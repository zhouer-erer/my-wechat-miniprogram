Page({
  data: {
  },
  startGame: function() {
    wx.navigateTo({
      url: '../game/game'
    })
  },
  showDeveloper: function() {
    wx.navigateTo({
      url: '../developer/developer'
    })
  },
  showRules: function() {
    wx.navigateTo({
      url: '../rules/rules'
    })
  }
})