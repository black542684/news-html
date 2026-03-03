<template>
  <div class="iphone-container">
    <img src="@/assets/iphone.svg" alt="iphone" class="iphone" />
    <!-- 拖动区域-点击可拖动 -->
    <div class="drag-area"></div>
    <!-- 关闭按钮-->
    <div class="close-btn" @click="closeWindow"></div>
    <!-- 屏幕区域 -->
    <div class="iphone-screen">
      <!-- 顶部区域 -->
      <div class="screen-top"></div>
      <!-- 内容区域 -->
      <div class="screen-content">
        <slot></slot>
      </div>
      <!-- 底部区域 -->
      <div class="screen-bottom"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const closeWindow = (): void => {
  // 使用 IPC 通知主进程关闭窗口
  const electron = (window as any).electron
  electron.ipcRenderer.send('close-current-window')
}
</script>

<style scoped lang="scss">
.iphone-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.iphone {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 2;
}
// 拖动区域
.drag-area {
  position: absolute;
  top: 0px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  height: 40px;
  z-index: 20;
  cursor: pointer;
  -webkit-app-region: drag;
}

.close-btn {
  position: absolute;
  top: 0px;
  right: 0px;
  width: 30px;
  height: 30px;
  z-index: 30;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.3);
  transition: background 0.3s;

  &:hover {
    background: rgba(0, 0, 0, 0.5);
  }

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 2px;
    background: #eeecec;
    border-radius: 2px;
  }

  &::before {
    transform: rotate(45deg);
  }

  &::after {
    transform: rotate(-45deg);
  }
}

.iphone-screen {
  position: absolute;
  top: 0px;
  left: 0px;
  right: 0px;
  bottom: 0px;
  z-index: 5;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding-left: 23px;
  padding-right: 22px;
  .screen-top {
    height: 60px;
  }
  .screen-content {
    flex: 1;
    overflow-x: hidden;
    overflow-y: auto;
    box-sizing: border-box;
    border-bottom-right-radius: 49px;
    border-bottom-left-radius: 51px;
    /* 隐藏滚动条 */
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .screen-bottom {
    height: 20px;
  }
}
</style>
