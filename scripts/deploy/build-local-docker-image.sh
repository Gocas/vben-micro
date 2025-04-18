# 声明这是一个bash脚本
#!/bin/bash  

# 获取脚本所在目录的绝对路径
SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
# 设置日志文件路径
LOG_FILE=${SCRIPT_DIR}/build-local-docker-image.log
# 初始化错误变量
ERROR=""
# 设置Docker镜像名称
IMAGE_NAME="lantrack-micro-web"

function stop_and_remove_container() {
    # Stop and remove the existing container
    # 停止并删除已存在的容器
    docker stop ${IMAGE_NAME} >/dev/null 2>&1
    docker rm ${IMAGE_NAME} >/dev/null 2>&1
}

function remove_image() {
    # Remove the existing image
    # 删除已存在的镜像
    docker rmi vben-admin-pro >/dev/null 2>&1
}

function install_dependencies() {
    # Install all dependencies
    # 切换到脚本所在目录
    cd ${SCRIPT_DIR}
    # 使用pnpm安装依赖，如果失败则设置错误信息
    pnpm install || ERROR="install_dependencies failed"
    pnpm run build || ERROR="install_dependencies failed"
}

function build_image() {
    # build docker
    # 构建Docker镜像，如果失败则设置错误信息
    docker build ../../ -f Dockerfile -t ${IMAGE_NAME} || ERROR="build_image failed"
}

function log_message() {
    # 检查是否存在错误
    if [[ ${ERROR} != "" ]];
    then
        # 如果有错误，输出错误信息到标准错误输出
        >&2 echo "build failed, Please check build-local-docker-image.log for more details"
        >&2 echo "ERROR: ${ERROR}"
        exit 1
    else
        # 如果没有错误，输出成功信息和运行容器的示例命令
        echo "构建的docker镜像完成，标签- '${IMAGE_NAME}'，使用下面的示例命令运行容器"
        echo ""
        echo "docker run -d -p 6800:80 --name ${IMAGE_NAME} -e BASE_URL=http://0.0.0.0:00/ ${IMAGE_NAME} "
    fi
}

# 输出信息：停止并删除已存在的容器和镜像
echo "Info: 停止并删除现有的容器和图像" | tee ${LOG_FILE}
stop_and_remove_container
remove_image

# 输出信息：安装依赖
echo "Info: 安装依赖" | tee -a ${LOG_FILE}
install_dependencies 1>> ${LOG_FILE} 2>> ${LOG_FILE}

# 如果没有错误，继续构建镜像
if [[ ${ERROR} == "" ]]; then
    # 输出信息：构建Docker镜像
    echo "Info: 构建Docker镜像" | tee -a ${LOG_FILE}
    build_image 1>> ${LOG_FILE} 2>> ${LOG_FILE}
fi

# 输出最终的日志信息
log_message | tee -a ${LOG_FILE}
