import { execSync } from 'node:child_process';

// 获取命令行参数（除了 `node` 和脚本路径）
const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('❌ 错误: 请传入镜像名称作为第一个参数');
  process.exit(1);
}

// 默认版本号是 `latest`
const imageName = args[0];
const imageTag = args[1] || 'latest';

try {
  // 执行 build-local-docker-image.sh，传递镜像名和版本号
  execSync(
    `./scripts/deploy/build-local-docker-image.sh ${imageName} ${imageTag}`,
    { stdio: 'inherit' },
  );
} catch (error) {
  console.error('❌ 执行构建失败', error);
  process.exit(1);
}
