# syntax=docker/dockerfile:1
# [INTRANET-ONLY] 仅内网可用: 构建时从局域网 NAS 上的 Nexus 拉 npm 包(192.168.50.148:30451),在外网或没有这台 NAS 的环境里构建会失败。
# 要在外网构建,传 --build-arg NPM_REGISTRY=https://registry.npmjs.org/ 。
#
# localcool 的静态站点 Dockerfile 模板(pnpm + Node 构建,nginx 提供)。复制到项目根目录并改名为 Dockerfile。
# 不使用 BuildKit 缓存卷,也不依赖清理策略: 下载成本由 NAS 上的 Nexus 代理缓存承担,所有项目和所有构建共用它。
# 层缓存仍然有效: 依赖层只在锁文件变化时重做。
FROM node:24-bookworm-slim AS build

# npm 源。用 IP 而不是 truenas.local: 构建容器里解析不了 mDNS 名字。
# npm 和 pnpm 都读 npm_config_registry。锁文件里默认源的包不记录下载地址,换源不需要改锁文件。
ARG NPM_REGISTRY=http://192.168.50.148:30451/repository/npm-proxy/
ENV npm_config_registry=${NPM_REGISTRY}

ARG PNPM_VERSION=12.16.1
RUN npm install -g pnpm@${PNPM_VERSION}
WORKDIR /app

# 依赖层: 只复制清单文件,源码变化不会使它失效。
COPY package.json pnpm-lock.yaml ./
# pnpm 12 reads overrides / allowBuilds / minimumReleaseAgeExclude from pnpm-workspace.yaml, not package.json. Without it
# the install ignores them and --frozen-lockfile can fail. The star keeps the template working for a repo that has none.
COPY pnpm-workspace.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .
# 构建命令来自 package.json 的脚本名,默认 build; 项目需要别的(如 build:nd)时用 --build-arg 或 Coolify 的构建参数覆盖。
ARG BUILD_SCRIPT=build
RUN pnpm run ${BUILD_SCRIPT}

FROM nginx:alpine
# 输出目录默认 dist。
ARG DIST_DIR=dist
COPY --from=build /app/${DIST_DIR} /usr/share/nginx/html
EXPOSE 80
