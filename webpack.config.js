const path = require("path");

module.exports = {
  mode: "development",

  entry: "./src/index.jsx",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
  },

  module: {
    rules: [
      {
        test: /\.jsx$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-react"],
          },
        },
      },
      {
        test: /\.css$/, // <-- для файлов .css
        use: ["style-loader", "css-loader"], // сначала css-loader, потом style-loader
      },
    ],
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },
  // watch: true,
};
