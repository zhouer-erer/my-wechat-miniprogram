Page({
  data: {
    targetNumber: 0,
    inputValue: '',
    history: [],
    chances: 8,
    gameOver: false,
    isWon: false
  },
  onLoad: function() {
    this.initGame();
  },
  initGame: function() {
    // 生成0-100之间的随机数
    const targetNumber = Math.floor(Math.random() * 101);
    this.setData({
      targetNumber: targetNumber,
      inputValue: '',
      history: [],
      chances: 8,
      gameOver: false,
      isWon: false
    });
  },
  inputChange: function(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },
  submitGuess: function() {
    const inputValue = this.data.inputValue;
    if (!inputValue) {
      wx.showToast({
        title: '请输入数字',
        icon: 'none'
      });
      return;
    }
    
    const guessNumber = parseInt(inputValue);
    if (isNaN(guessNumber) || guessNumber < 0 || guessNumber > 100) {
      wx.showToast({
        title: '请输入0-100之间的数字',
        icon: 'none'
      });
      return;
    }
    
    let result = '';
    if (guessNumber === this.data.targetNumber) {
      result = '猜对了！';
      this.setData({
        gameOver: true,
        isWon: true
      });
    } else if (guessNumber > this.data.targetNumber) {
      result = '大了！';
    } else {
      result = '小了！';
    }
    
    const newHistory = this.data.history.concat({
      number: guessNumber,
      result: result
    });
    
    const newChances = this.data.chances - 1;
    
    if (!this.data.gameOver && newChances <= 0) {
      this.setData({
        gameOver: true,
        isWon: false
      });
    }
    
    this.setData({
      history: newHistory,
      chances: newChances,
      inputValue: ''
    });
  },
  restartGame: function() {
    this.initGame();
  }
})