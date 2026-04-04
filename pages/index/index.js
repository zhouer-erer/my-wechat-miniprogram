Page({
  data: {
    // 页面数据
  },
  onLoad: function(options) {
    // 页面加载时执行
    console.log('页面加载');
  },
  onReady: function() {
    // 页面初次渲染完成时执行
  },
  onShow: function() {
    // 页面显示时执行
  },
  onHide: function() {
    // 页面隐藏时执行
  },
  onUnload: function() {
    // 页面卸载时执行
  },
  // 导航到美食页面
  navigateToFood: function() {
    wx.navigateTo({
      url: '../food/food'
    });
  },
  // 导航到学习页面
  navigateToStudy: function() {
    wx.navigateTo({
      url: '../study/study'
    });
  },
  // 导航到装修页面
  navigateToDecoration: function() {
    wx.navigateTo({
      url: '../decoration/decoration'
    });
  },
  // 导航到洗浴页面
  navigateToBath: function() {
    wx.navigateTo({
      url: '../bath/bath'
    });
  },
  // 导航到汽车页面
  navigateToCar: function() {
    wx.navigateTo({
      url: '../car/car'
    });
  },
  // 导航到KTV页面
  navigateToKTV: function() {
    wx.navigateTo({
      url: '../ktv/ktv'
    });
  },
  // 导航到住宿页面
  navigateToHotel: function() {
    wx.navigateTo({
      url: '../hotel/hotel'
    });
  },
  // 导航到工作页面
  navigateToJob: function() {
    wx.navigateTo({
      url: '../job/job'
    });
  },
  // 导航到结婚页面
  navigateToWedding: function() {
    wx.navigateTo({
      url: '../wedding/wedding'
    });
  }
})