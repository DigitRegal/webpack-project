const glob = require('glob');
const path = require('path');
const fs = require('fs');
const TerserPlugin = require('terser-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const { WebpackManifestPlugin } = require('webpack-manifest-plugin');

module.exports = {
    mode: 'development', // или 'production'

    entry: {
        app: './assets-dev/app/index.js'
    },

    output: {
        path: path.resolve(__dirname, 'assets'),
        filename: 'scripts/[name].[contenthash:8].js',
        chunkFilename: 'scripts/[id].[contenthash:8].js',
        clean: true
    },

    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            },
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            },
            {
                test: /\.(ttf|otf|eot|woff|woff2)$/,
                type: 'asset/resource',
                generator: { filename: 'fonts/[name].[hash][ext]' }
            },
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    {
                        loader: 'css-loader',
                        options: {
                            importLoaders: 2, // после css-loader будут ещё 2 loader'а
                            modules: false
                        }
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: [
                                    'autoprefixer',
                                    'cssnano'
                                ]
                            }
                        }
                    },
                    {
                        loader: 'sass-loader', // компилирует SCSS/SASS в CSS
                        options: {
                            sourceMap: true, // для отладки в dev-режиме
                            api: 'modern-compiler', // актуальная версия API
                        }
                    }
                ]
            },
            {
                test: /\.(png|jpg|jpeg|gif|webp|avif|ico|bmp|svg)$/i,
                type: 'asset',
                parser: {
                    dataUrlCondition: {
                        maxSize: 0 // 8 KB — файлы меньше 8 KB будут data:URL
                    }
                },
                generator: {
                    // filename: 'images/[hash][ext][query]'
                    filename: 'images/[name][ext][query]'
                }
            },
        ]
    },

    plugins: [
        new MiniCssExtractPlugin({
            filename: 'styles/[name].[contenthash:8].css',
            chunkFilename: 'styles/chunk.[id].[contenthash].css'
        }),
        new WebpackManifestPlugin({
            fileName: 'manifest.json', // имя файла манифеста
            publicPath: '/assets/' // путь в браузере
        }),
    ],

    optimization: {
        minimize: true,
        minimizer: [
            new TerserPlugin(),
            new CssMinimizerPlugin() // минификация CSS
        ],
        splitChunks: {
            cacheGroups: {
                vendors: {
                    name: 'dynamic',
                    chunks: 'async',
                    reuseExistingChunk: true
                }
            }
        }
    },

    resolve: {
        alias: {
            '@root': path.resolve(__dirname, 'assets-dev/'),
            // '@blocks': path.resolve(__dirname, 'assets-dev/blocks/')
        }
    },

    // Опции для source maps (удобно для отладки)
    devtool: 'source-map'
};