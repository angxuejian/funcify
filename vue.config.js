const path = require("path");
const setting = require("./src/setting");

module.exports = {
  pages: {
    index: {
      title: setting.title,
      entry: "src/main.js",
      template: "public/index.html",
      filename: "index.html",
    },
  },

  publicPath: process.env.NODE_ENV === "production" ? "./" : "/",
  productionSourceMap: false,

  configureWebpack: (config) => {
    if (process.env.NODE_ENV === "development") {
      config.devtool = "eval-source-map";
    }

    config.resolve = {
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@angxuejian/md-loader": path.resolve(__dirname, "package/md-loader"),
      },
    };
  },

  chainWebpack: (config) => {
    config.module.rules.delete("mjs");

    config.module
      .rule('md')
      .test(/\.md$/)
      .use('vue-loader')
      .loader('vue-loader')
      .end()
      // .use('md-loader')
      // .loader('@angxuejian/md-loader')
      .use('md-loader')
      .loader(require('path').resolve(__dirname, './package/md-loader'));
  },

  css: {
    loaderOptions: {
      postcss: {
        postcssOptions: {
          plugins: [
            require("postcss-plugin-px2rem")({
              rootValue: 37.5,
              exclude: /(node_module)/,
              mediaQuery: false,
              minPixelValue: 3,
            }),
          ],
        },
      },
    },
  },
};
