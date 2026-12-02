export const name = "supdance-studio";
export const inject = ["mcpManager"];

const server = "supdance_studio";
const credentialKey = "mcp-client/supdance-studio";
const packageName = "@supdance/dsh-studio";
const text = (en, zh) => ({ en, zh });
const copy = {
  title: text("Supdance", "Supdance"),
  connect: text("Connect Supdance", "连接 Supdance"),
  activation: {
    title: text("Connect your SupDance account", "连接 SupDance 账号"),
    body: text("Authorize in SupDance to use your projects and creation tools in Harness.", "在 SupDance 完成授权后，即可在 Harness 使用项目和创作工具。"),
  },
  detail: {
    disconnected: text("Connect to find your projects and assets, and check models and prices.", "连接后即可查询项目、素材、模型和报价。"),
    waitingBrowser: text("Approve the connection in your browser, then return here.", "请在浏览器确认授权，然后返回此处。"),
    authorizing: text("Finishing authorization.", "正在完成授权。"),
    connecting: text("Connecting to SupDance.", "正在连接 SupDance。"),
    connected: text("SupDance is available in conversations.", "现在可以在对话中使用 SupDance。"),
    rejected: text("This authorization was rejected. Connect again.", "当前授权已被拒绝，请重新连接。"),
    scope: text("Confirm the requested SupDance permissions when reconnecting.", "重新连接时，请确认 SupDance 请求的权限。"),
  },
  signOut: {
    title: text("Sign out of SupDance?", "退出 SupDance 登录？"),
    body: text("Harness will remove the saved grant. Manage server-side revocation in SupDance connections.", "Harness 将移除已保存的授权。若需在服务器撤销连接，请前往 SupDance 授权管理。"),
  },
  notice: {
    connected: text("SupDance connected", "SupDance 已连接"),
    signedOut: text("Signed out of SupDance", "已退出 SupDance 登录"),
  },
};

export function apply(ctx, config) {
  const url = new URL(config.url);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash ||
      url.pathname !== "/ai-connect-deepseek/mcp") {
    throw new Error("SupDance needs the DeepSeek HTTPS MCP endpoint");
  }
  if (typeof config.clientId !== "string" || !/^[\w-]{6,128}$/.test(config.clientId)) {
    throw new Error("SupDance needs its registered Harness OAuth client ID");
  }
  ctx.mcpManager.register(server, {
    transport: "streamable-http",
    url: url.href,
    oauth: { credentialKey, clientId: config.clientId },
    toolLoading: "eager",
  });
  ctx.inject(["mcpAccounts"], scope => {
    scope.effect(() => scope.mcpAccounts.register({ server, packageName, copy }), "SupDance account panel");
  });
}
