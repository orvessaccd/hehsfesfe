#!/usr/bin/env python3
"""Deploy angular-shadcn-demo to 43 server via SSH."""

import os
import subprocess
import sys
import tarfile
import tempfile
import time

import paramiko

SERVER = "43.248.77.134"
USER = "root"
PASS = "LVFtSg5ypsHl3q93"
REMOTE_DIR = "/opt/angular-shadcn-demo"
PORT = 3088
MAX_RETRIES = 3

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))


def run_local(cmd, cwd=None):
    print(f"  $ {cmd}")
    subprocess.run(cmd, shell=True, check=True, cwd=cwd or SCRIPT_DIR)


def ssh_connect():
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            client = paramiko.SSHClient()
            client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
            client.connect(SERVER, username=USER, password=PASS, timeout=30)
            return client
        except Exception as e:
            print(f"  SSH attempt {attempt}/{MAX_RETRIES} failed: {e}")
            if attempt < MAX_RETRIES:
                time.sleep(4 * attempt)
            else:
                raise


def ssh_exec(client, cmd):
    print(f"  remote> {cmd}")
    stdin, stdout, stderr = client.exec_command(cmd, timeout=120)
    out = stdout.read().decode()
    err = stderr.read().decode()
    code = stdout.channel.recv_exit_status()
    if out:
        print(out)
    if err:
        print(err, file=sys.stderr)
    if code != 0:
        raise RuntimeError(f"Remote command failed (exit {code}): {cmd}")
    return out


def main():
    print("==> Building project...")
    run_local("./build.sh")

    print("==> Creating deployment package...")
    tmp_tar = "/tmp/angular-shadcn-demo.tar.gz"
    with tempfile.TemporaryDirectory() as tmpdir:
        backend_dir = os.path.join(tmpdir, "backend")
        frontend_dir = os.path.join(tmpdir, "frontend/dist/frontend/browser")
        os.makedirs(backend_dir)
        os.makedirs(frontend_dir)

        for f in ["server.js", "package.json", "package-lock.json"]:
            src = os.path.join(SCRIPT_DIR, "backend", f)
            if os.path.exists(src):
                subprocess.run(["cp", src, backend_dir], check=True)

        dist_src = os.path.join(SCRIPT_DIR, "frontend/dist/frontend/browser")
        subprocess.run(["cp", "-r", f"{dist_src}/.", frontend_dir], check=True)

        with tarfile.open(tmp_tar, "w:gz") as tar:
            tar.add(tmpdir, arcname=".")

    print("==> Connecting to server...")
    client = ssh_connect()
    sftp = client.open_sftp()

    print("==> Uploading package...")
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            sftp.put(tmp_tar, "/tmp/angular-shadcn-demo.tar.gz")
            break
        except Exception as e:
            print(f"  Upload attempt {attempt}/{MAX_RETRIES} failed: {e}")
            if attempt < MAX_RETRIES:
                time.sleep(4 * attempt)
            else:
                raise

    sftp.close()

    print("==> Deploying on server...")
    deploy_cmds = f"""
set -e
if ! command -v node &>/dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi
if ! command -v pm2 &>/dev/null; then
  npm install -g pm2
fi
mkdir -p {REMOTE_DIR}
tar xzf /tmp/angular-shadcn-demo.tar.gz -C {REMOTE_DIR}
rm -f /tmp/angular-shadcn-demo.tar.gz
cd {REMOTE_DIR}/backend
npm install --production
pm2 delete angular-shadcn-demo 2>/dev/null || true
PORT={PORT} pm2 start server.js --name angular-shadcn-demo
pm2 save
pm2 status angular-shadcn-demo
curl -s http://localhost:{PORT}/api/health || true
"""
    ssh_exec(client, deploy_cmds)
    client.close()

    os.remove(tmp_tar)

    print("")
    print("=" * 42)
    print("  部署成功！")
    print(f"  访问地址: http://{SERVER}:{PORT}")
    print("=" * 42)


if __name__ == "__main__":
    main()
