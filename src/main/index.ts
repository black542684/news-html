import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import generateNews from './client'
import { parseNewsResponse } from './parser'

function createWindow(): void {
  // 主窗口
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // 加载渲染进程的 HTML 文件
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // 生成新闻的 IPC 事件
  ipcMain.on('generate-news', (event, arg) => {
    console.log('send generate-news', arg)
    generateNews(arg).then((news) => {
      const parsedNews = parseNewsResponse(news)
      event.reply('generate-news', parsedNews)
      console.log('生成新闻完成')
    })
  })

  // 显示新闻详情的 IPC 事件
  ipcMain.on('show-news-detail', (_, news) => {
    const detailWindow = new BrowserWindow({
      width: 400,
      height: 810,
      show: false,
      frame: false,
      transparent: true,
      resizable: false,
      webPreferences: {
        preload: join(__dirname, '../preload/index.js'),
        sandbox: false,
        contextIsolation: false,
        nodeIntegration: true
      }
    })

    // 窗口准备好显示时触发
    detailWindow.on('ready-to-show', () => {
      detailWindow.show()
    })

    // 加载渲染进程的 HTML 文件
    if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
      detailWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
    } else {
      detailWindow.loadFile(join(__dirname, '../renderer/index.html'))
    }

    detailWindow.webContents.on('did-finish-load', () => {
      // 先发送窗口类型，再发送新闻数据
      detailWindow.webContents.send('window-type', 'detail')
      detailWindow.webContents.send('load-news-detail', news)
    })
  })

  // 关闭当前窗口的 IPC 事件
  ipcMain.on('close-current-window', (event) => {
    // 从事件.sender获取当前窗口的 WebContents
    const webContents = event.sender
    // 从 WebContents 获取 BrowserWindow 实例
    const win = BrowserWindow.fromWebContents(webContents)
    if (win) {
      // 销毁窗口，释放资源
      win.destroy()
    }
  })

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
