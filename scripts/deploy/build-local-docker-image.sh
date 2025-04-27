# 声明这是一个bash脚本
#!/bin/bash  

# 遇到任何错误就退出
set -e  

# # 获取脚本所在目录的绝对路径
# SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
# 获取脚本所在目录
SCRIPT_DIR=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" &>/dev/null && pwd)
# 设置日志文件路径
LOG_FILE=${SCRIPT_DIR}/build-local-docker-image.log
# 初始化错误变量
ERROR=""

# 获取命令行参数 设置Docker镜像
IMAGE_NAME="$1" # 第一个参数 镜像名
IMAGE_TAG="$2" # 第二个参数 镜像标签

# 检查是否传入了镜像名
if [[ -z "${IMAGE_NAME}" ]]; then
    echo "❌ 错误: 必须传入镜像名称作为第一个参数"
    echo "示例: ./build-local-docker-image.sh lantrack-micro-web"
    exit 1
fi

# 如果未传版本号，默认用 latest
if [[ -z "${IMAGE_TAG}" ]]; then
    IMAGE_TAG="latest"
fi

# 完整镜像名
FULL_IMAGE_NAME="${IMAGE_NAME}:${IMAGE_TAG}"

function stop_and_remove_container() {
    echo "Stopping and removing container and image for ${IMAGE_NAME}..."

    # 检查本地是否存在指定镜像
    if docker image ls --format "{{.Repository}}" | grep -w "${IMAGE_NAME}" >/dev/null 2>&1; then
        echo "Found image: ${IMAGE_NAME}, proceeding to stop and remove..."

        # 停止并删除容器
        docker stop ${IMAGE_NAME} >/dev/null 2>&1 || true
        docker rm ${IMAGE_NAME} >/dev/null 2>&1 || true

        # 删除镜像
        remove_image
    else
        echo "No image named ${IMAGE_NAME} found, skipping removal."
    fi
}

function remove_image() {
    # Remove the existing image
    echo "Removing docker image ${FULL_IMAGE_NAME}..."

    # 删除已存在的镜像
    docker rmi ${FULL_IMAGE_NAME} >/dev/null 2>&1
}

function install_dependencies() {
    # Install all dependencies
    echo "Installing dependencies..."

    # 切换到脚本所在目录
    cd ${SCRIPT_DIR}
    # 使用pnpm安装依赖，如果失败则设置错误信息
    pnpm install >>${LOG_FILE} 2>&1 || ERROR="install_dependencies failed"
    pnpm run build >>${LOG_FILE} 2>&1 || ERROR="install_dependencies failed"
}

function build_image() {
    # build docker
    echo "Building docker image..."
    # 构建Docker镜像，如果失败则设置错误信息
    docker build "${SCRIPT_DIR}/../../" -f "${SCRIPT_DIR}/Dockerfile" -t ${FULL_IMAGE_NAME} >>${LOG_FILE} 2>&1 || ERROR="build_image failed"

}

function log_message() {
    # 检查是否存在错误
    if [[ ${ERROR} != "" ]]; then
        # 如果有错误，输出错误信息到标准错误输出
        >&2 echo "build failed, please check ${LOG_FILE} for more details"
        >&2 echo "ERROR: ${ERROR}"
        exit 1
    else
        # 如果没有错误，输出成功信息和运行容器的示例命令
        echo "构建的docker镜像完成，标签- '${FULL_IMAGE_NAME}'，使用下面的示例命令运行容器"
        echo ""
        echo "docker run -d -p 6800:80 --name ${IMAGE_NAME} -e BASE_URL=http://0.0.0.0:00/ ${FULL_IMAGE_NAME} "
    fi
}

# 输出信息：停止并删除已存在的容器和镜像
echo "show LOG: ${LOG_FILE}"
echo "Info: 停止并删除现有的容器和图像" | tee ${LOG_FILE}
stop_and_remove_container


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
