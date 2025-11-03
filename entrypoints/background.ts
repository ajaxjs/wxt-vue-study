export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });

  // 监听扩展图标的点击事件
  browser.action.onClicked.addListener(async (tab) => {
    if (tab.id === undefined) return;
    
    try {
      // 检查侧边栏是否已经打开
      const isOpen = await browser.sidePanel.getOptions({ tabId: tab.id });
      
      if (isOpen.enabled === true) {
        // 如果已经打开，则关闭侧边栏
        await browser.sidePanel.setOptions({ tabId: tab.id, enabled: false });
      } else {
        // 如果未打开，则打开侧边栏
        await browser.sidePanel.setOptions({ tabId: tab.id, enabled: true });
      }
    } catch (error) {
      console.error('Error toggling sidepanel:', error);
    }
  });
});
