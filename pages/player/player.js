Page({
  data: {
    currentSong: {
      id: 1,
      name: '古风音乐1',
      artist: '古风歌手',
      cover: 'https://picsum.photos/200/200?random=1',
      url: 'http://localhost:3000/1.mp3'
    },
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    progressWidth: 0,
    playMode: 'loop', // loop, random, single
    playModeText: '循环播放',
    audioContext: null,
    playlist: []
  },

  onLoad: function(options) {
    this.loadPlaylist();
    if (options.songId) {
      const song = this.data.playlist.find(s => s.id == options.songId);
      if (song) {
        this.setData({ currentSong: song });
      }
    }
    this.initAudioContext();
    // 自动播放歌曲
    setTimeout(() => {
      this.data.audioContext.play();
    }, 100);
  },

  onUnload: function() {
    if (this.data.audioContext) {
      this.data.audioContext.destroy();
    }
  },

  initAudioContext: function() {
    const audioContext = wx.createInnerAudioContext();
    audioContext.src = this.data.currentSong.url;
    audioContext.loop = this.data.playMode === 'loop';

    audioContext.onPlay(() => {
      this.setData({ isPlaying: true });
    });

    audioContext.onPause(() => {
      this.setData({ isPlaying: false });
    });

    audioContext.onEnded(() => {
      if (this.data.playMode === 'loop') {
        audioContext.seek(0);
        audioContext.play();
      } else if (this.data.playMode === 'random') {
        this.playRandomSong();
      } else {
        // single mode
        audioContext.seek(0);
        audioContext.play();
      }
    });

    audioContext.onTimeUpdate(() => {
      const currentTime = audioContext.currentTime;
      const duration = audioContext.duration || 1;
      const progressWidth = (currentTime / duration) * 100;
      this.setData({
        currentTime,
        duration,
        progressWidth
      });
    });

    this.setData({ audioContext });
  },

  loadPlaylist: function() {
    // 模拟播放列表数据
    this.setData({
      playlist: [
        {
          id: 1,
          name: "起风了",
          artist: "买辣椒也用券",
          cover: "https://picsum.photos/200/200?random=1",
          url: "https://music.163.com/song/media/outer/url?id=1330348068.mp3"
      },
      {
          id: 2,
          name: "晴天",
          artist: "周杰伦",
          cover: "https://picsum.photos/200/200?random=3",
          url: "https://music.163.com/song/media/outer/url?id=167964.mp3"
      },
      {
          id: 3,
          name: "稻香",
          artist: "周杰伦",
          cover: "https://picsum.photos/200/200?random=4",
          url: "https://music.163.com/song/media/outer/url?id=167951.mp3"
      },
        {
          id: 4,
          name: '古风音乐1',
          artist: '古风歌手',
          cover: 'https://picsum.photos/200/200?random=1',
          url: 'http://localhost:3000/1.mp3'
        },
        {
          id: 5,
          name: '古风音乐2',
          artist: '古风歌手',
          cover: 'https://picsum.photos/200/200?random=2',
          url: 'http://localhost:3000/2.mp3'
        },
        {
          id: 6,
          name: '古风音乐3',
          artist: '古风歌手',
          cover: 'https://picsum.photos/200/200?random=3',
          url: 'http://localhost:3000/3.mp3'
        },
        {
          id: 7,
          name: '古风音乐4',
          artist: '古风歌手',
          cover: 'https://picsum.photos/200/200?random=4',
          url: 'http://localhost:3000/4.mp3'
        }
      ]
    });
  },

  onPlayPause: function() {
    const audioContext = this.data.audioContext;
    if (this.data.isPlaying) {
      audioContext.pause();
    } else {
      audioContext.play();
    }
  },

  onPrev: function() {
    const currentIndex = this.data.playlist.findIndex(song => song.id === this.data.currentSong.id);
    const prevIndex = (currentIndex - 1 + this.data.playlist.length) % this.data.playlist.length;
    this.playSong(this.data.playlist[prevIndex]);
  },

  onNext: function() {
    const currentIndex = this.data.playlist.findIndex(song => song.id === this.data.currentSong.id);
    const nextIndex = (currentIndex + 1) % this.data.playlist.length;
    this.playSong(this.data.playlist[nextIndex]);
  },

  playSong: function(song) {
    const audioContext = this.data.audioContext;
    audioContext.stop();
    audioContext.src = song.url;
    audioContext.play();
    this.setData({ currentSong: song });
  },

  playRandomSong: function() {
    const currentIndex = this.data.playlist.findIndex(song => song.id === this.data.currentSong.id);
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * this.data.playlist.length);
    } while (randomIndex === currentIndex);
    this.playSong(this.data.playlist[randomIndex]);
  },

  onModeChange: function() {
    const modes = ['loop', 'random', 'single'];
    const modeTexts = ['循环播放', '随机播放', '单曲循环'];
    const currentIndex = modes.indexOf(this.data.playMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    const newMode = modes[nextIndex];
    const newModeText = modeTexts[nextIndex];
    
    this.setData({
      playMode: newMode,
      playModeText: newModeText
    });
    
    this.data.audioContext.loop = newMode === 'single';
  },

  onProgressTap: function(e) {
    const progressBarWidth = e.currentTarget.width;
    const tapPosition = e.detail.x;
    const progress = (tapPosition / progressBarWidth) * 100;
    const duration = this.data.duration;
    const seekTime = (progress / 100) * duration;
    
    this.data.audioContext.seek(seekTime);
  },

  formatTime: function(seconds) {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
});