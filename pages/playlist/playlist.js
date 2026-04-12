const innerAudioContext = wx.createInnerAudioContext()

Page({
  data: {
    songList: [
      {
        name: "起风了",
        artist: "买辣椒也用券",
        coverUrl: "https://picsum.photos/200/200?random=1",
        src: "https://music.163.com/song/media/outer/url?id=1330348068.mp3"
      },
      {
        name: "晴天",
        artist: "周杰伦",
        coverUrl: "https://picsum.photos/200/200?random=3",
        src: "https://music.163.com/song/media/outer/url?id=167964.mp3"
      },
      {
        name: "稻香",
        artist: "周杰伦",
        coverUrl: "https://picsum.photos/200/200?random=4",
        src: "https://music.163.com/song/media/outer/url?id=167951.mp3"
      },
      {

          name: '古风音乐1',
          artist: '古风歌手',
          coverUrl: 'https://picsum.photos/200/200?random=1',
          src: 'http://localhost:3000/1.mp3'
        },
        {
      
          name: '古风音乐2',
          artist: '古风歌手',
          coverUrl: 'https://picsum.photos/200/200?random=2',
          src: 'http://localhost:3000/2.mp3'
        },
        {
         
          name: '古风音乐3',
          artist: '古风歌手',
          coverUrl: 'https://picsum.photos/200/200?random=3',
          src: 'http://localhost:3000/3.mp3'
        },
        {
          name: '古风音乐4',
          artist: '古风歌手',
          coverUrl: 'https://picsum.photos/200/200?random=4',
          src: 'http://localhost:3000/4.mp3'
        }
    ],
    currentIndex: -1,
    isPlaying: false,
    currentTime: "00:00",
    duration: "00:00",
    progress: 0,
    playlistName: '播放列表'
  },

  onLoad(options) {
    console.log("当前songList数据：", this.data.songList);
    this.initAudioEvent();
    
    // 检查是否是从每日推荐跳转过来的
    if (options.type === 'recommend') {
      this.setData({ playlistName: '每日推荐' });
    }
  },

  onUnload() {
    innerAudioContext.destroy()
  },

  initAudioEvent() {
    // 1. 音频加载完成（增加空值判断）
    innerAudioContext.onCanplay(() => {
      // 关键：判断duration是否有效，避免undefined
      if (innerAudioContext.duration && !isNaN(innerAudioContext.duration)) {
        const duration = this.formatTime(innerAudioContext.duration)
        this.setData({ duration })
        console.log("音频加载完成，总时长：", duration)
      } else {
        console.warn("音频时长无效，可能加载失败")
      }
    })

    // 2. 播放进度更新（增加空值判断）
    innerAudioContext.onTimeUpdate(() => {
      if (innerAudioContext.currentTime && innerAudioContext.duration && !
        isNaN(innerAudioContext.duration)) {
        const currentTime = this.formatTime(innerAudioContext.currentTime)
        const progress = (innerAudioContext.currentTime / innerAudioContext.duration) * 100
        this.setData({ currentTime, progress })
      }
    })

    // 3. 播放结束
    innerAudioContext.onEnded(() => {
      this.nextSong()
    })

    // 4. 错误监听（优化提示）
    innerAudioContext.onError((err) => {
      console.error("音频播放错误：", err)
      wx.showToast({
        title: "音频加载失败，请检查链接",
        icon: "none",
        duration: 2000
      })
      // 播放失败时重置状态
      this.setData({ isPlaying: false, currentIndex: -1, progress: 0, 
        currentTime: "00:00" })
    })
  },

  playSong(e) {
    const index = e.currentTarget.dataset.index
    const { currentIndex, isPlaying, songList } = this.data
    console.log("点击播放第", index + 1, "首歌");

    // 点击当前播放歌曲：暂停/继续
    if (index === currentIndex) {
      if (isPlaying) {
        innerAudioContext.pause()
        this.setData({ isPlaying: false })
      } else {
        innerAudioContext.play()
        this.setData({ isPlaying: true })
      }
      return
    }

    // 点击新歌曲：切换播放
    this.setData({
      currentIndex: index,
      isPlaying: true,
      progress: 0,
      currentTime: "00:00",
      duration: "00:00"
    })

    // 加载新音频
    innerAudioContext.src = songList[index].src
    innerAudioContext.play()
  },

  nextSong() {
    let { currentIndex, songList } = this.data
    currentIndex = (currentIndex + 1) % songList.length

    this.setData({
      currentIndex,
      isPlaying: true,
      progress: 0,
      currentTime: "00:00",
      duration: "00:00"
    })

    innerAudioContext.src = songList[currentIndex].src
    innerAudioContext.play()
  },

  // 时间格式化（增加空值兜底）
  formatTime(time) {
    if (!time || isNaN(time)) return "00:00"
    const minute = Math.floor(time / 60)
    const second = Math.floor(time % 60)
    return `${minute.toString().padStart(2, '0')}:${second.toString().padStart(2, '0')}`
  }
})