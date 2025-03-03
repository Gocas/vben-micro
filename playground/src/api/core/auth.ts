import { SmEncryption } from '#/api/cipher';
import { PrefixEnum } from '#/api/prefixEnum';
import { baseRequestClient, requestClient } from '#/api/request';

const sm2 = new SmEncryption({});

export namespace AuthApi {
  /** 登录接口参数 */
  export interface LoginParams {
    password?: string;
    username?: string;
  }

  /** 登录接口返回值 */
  export interface LoginResult {
    accessToken?: string;
  }

  export interface RefreshTokenResult {
    data: string;
    status: number;
  }
}

/**
 * 登录
 */
const loginData = { captcha: '', device: 'pc', rememberMe: false, uuid: '' };
export async function loginApi(data: AuthApi.LoginParams) {
  const { password: cipher, username: account } = data;
  if (!account || !cipher) {
    throw new Error('请输入用户名和密码');
  }
  const username = sm2.encrypt(account);
  const password = sm2.encrypt(cipher);
  return requestClient.post<string>(
    `${PrefixEnum.GOD}/sys/login/userpass`,
    Object.assign(loginData, { password, username }),
    { withCredentials: true },
  );
}

/**
 * 刷新accessToken
 */
export async function refreshTokenApi() {
  return baseRequestClient.post<AuthApi.RefreshTokenResult>(
    '/auth/refresh',
    null,
    {
      withCredentials: true,
    },
  );
}

/**
 * 退出登录
 */
export async function logoutApi() {
  return baseRequestClient.post('/auth/logout', null, {
    withCredentials: true,
  });
}

/**
 * 获取用户权限码
 */
export async function getAccessCodesApi() {
  return requestClient.get<string[]>(
    `${PrefixEnum.GOD}/sys/sysmenu/buttonRoute`,
  );
}
