import { getProxyToken } from "../shared/api";
import { getData } from "../shared/chrome";
import { StorageType } from "../shared/type";

export const parseGithubUrl = (url: string): { user: string; repo: string } => {
    const [user, repo] = url.replace("https://github.com/", "").split("/");
    return { user, repo };
}

export const isOauthTokenEnable = async (): Promise<boolean> => {
    const data = await getData([StorageType.GITHUB_OAUTH_TOKEN]);
    return !!data[StorageType.GITHUB_OAUTH_TOKEN];
}

export const getHtmlPreviewPageUrl = async (url: string, user: string, repo: string): Promise<string> => {
    const PREVIEW_BASE = "https://github-html-preview.dohyeon5626.com";
    
    const data = await getData([StorageType.GITHUB_OAUTH_TOKEN, StorageType.INPUT_TOKEN]);
    
    const tokenList = [
      data[StorageType.GITHUB_OAUTH_TOKEN],
      data[StorageType.INPUT_TOKEN],
    ].filter(Boolean);
    
    if (!tokenList.length) return `${PREVIEW_BASE}/?${url}`;
    
    const proxyToken = await getProxyToken(user, repo, tokenList);
    return `${PREVIEW_BASE}/?${url}&${proxyToken}&${Date.now()}`;
}
