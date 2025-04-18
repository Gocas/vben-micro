import { execa, getPackages } from '@vben/node-utils';

import { cancel, confirm, isCancel, select } from '@clack/prompts';

interface RunOptions {
  command?: string;
}

export async function run(options: RunOptions) {
  const { command } = options;
  if (!command) {
    console.error('Please enter the command to run');
    process.exit(1);
  }
  const { packages } = await getPackages();
  // const appPkgs = await findApps(process.cwd(), packages);
  // const websitePkg = packages.find(
  //   (item) => item.packageJson.name === '@vben/website',
  // );

  // 只显示有对应命令的包
  const selectPkgs = packages.filter((pkg) => {
    return (pkg?.packageJson as Record<string, any>)?.scripts?.[command];
  });

  const selectedPkgs: string[] = [];

  if (selectPkgs.length > 1) {
    let continueSelecting = true;

    while (continueSelecting && selectPkgs.length > selectedPkgs.length) {
      // 过滤掉已选择的包
      const remainingPkgs = selectPkgs.filter(
        (pkg) => !selectedPkgs.includes(pkg?.packageJson.name),
      );

      const selectPkg = await select<string>({
        message: `Select the app you need to run [${command}] (${selectedPkgs.length} selected):`,
        options: remainingPkgs.map((item) => ({
          label: item?.packageJson.name,
          value: item?.packageJson.name,
        })),
      });

      if (isCancel(selectPkg) || !selectPkg) {
        if (selectedPkgs.length === 0) {
          cancel('👋 Has cancelled');
          process.exit(0);
        } else {
          continueSelecting = false;
        }
      } else {
        selectedPkgs.push(selectPkg as string);

        // 如果还有包可以选择，询问是否继续选择
        if (selectedPkgs.length < selectPkgs.length) {
          const shouldContinue = await confirm({
            message: `已选择 ${selectedPkgs.length} 个项目，是否继续选择更多项目？`,
          });

          if (isCancel(shouldContinue) || !shouldContinue) {
            continueSelecting = false;
          }
        } else {
          continueSelecting = false;
        }
      }
    }
  } else if (selectPkgs.length === 1) {
    selectedPkgs.push(selectPkgs[0]?.packageJson?.name ?? '');
  }

  if (selectedPkgs.length === 0) {
    console.error('No app selected');
    process.exit(1);
  }

  // 执行所有选中的包的命令
  console.log(
    `\n正在启动 ${selectedPkgs.length} 个项目: ${selectedPkgs.join(', ')}\n`,
  );

  // 使用Promise.all并行启动所有项目
  await Promise.all(
    selectedPkgs.map((pkg) => {
      console.log(`启动项目: ${pkg}`);
      // 使用execa而不是execaCommand，这样可以获取子进程对象
      const subprocess = execa('pnpm', [`--filter=${pkg}`, 'run', command], {
        env: {
          FORCE_COLOR: 'true',
        },
        stdio: 'pipe',
      });

      // 为每个项目的输出添加前缀，以便区分不同项目的日志
      if (subprocess.stdout) {
        subprocess.stdout.on('data', (data) => {
          console.log(`[${pkg}] ${data.toString().trimEnd()}`);
        });
      }
      if (subprocess.stderr) {
        subprocess.stderr.on('data', (data) => {
          console.error(`[${pkg}] ${data.toString().trimEnd()}`);
        });
      }

      return subprocess;
    }),
  );
}

/**
 * 过滤app包
 * @param root
 * @param packages
 */
// async function findApps(root: string, packages: Package[]) {
//   // apps内的
//   const appPackages = packages.filter((pkg) => {
//     const viteConfigExists = fs.existsSync(join(pkg.dir, 'vite.config.mts'));
//     return pkg.dir.startsWith(join(root, 'apps')) && viteConfigExists;
//   });

//   return appPackages;
// }
