export default {
  async fetch(request, env, ctx) {
    // 将请求转交给前端静态资源
    return env.ASSETS.fetch(request);
  }
};
