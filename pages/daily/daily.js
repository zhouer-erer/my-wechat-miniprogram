Page({
  data: {
    songs: [],
    currentDate: ''
  },

  onLoad: function() {
    this.loadSongs();
    this.setCurrentDate();
  },

  setCurrentDate: function() {
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const currentDate = `${year}年${month}月${day}日`;
    this.setData({ currentDate });
  },

  loadSongs: function() {
    // 模拟每日推荐歌曲数据
    const songs = [
      {
        id: 1,
        name: '古风音乐1',
        artist: '古风歌手',
        cover: 'https://picsum.photos/200/200?random=1',
        url: 'http://localhost:3000/1.mp3'
      },
      {
        id: 2,
        name: '古风音乐2',
        artist: '古风歌手',
        cover: 'https://picsum.photos/200/200?random=2',
        url: 'http://localhost:3000/2.mp3'
      },
      {
        id: 3,
        name: '古风音乐3',
        artist: '古风歌手',
        cover: 'https://picsum.photos/200/200?random=3',
        url: 'http://localhost:3000/3.mp3'
      },
      {
        id: 4,
        name: '古风音乐4',
        artist: '古风歌手',
        cover: 'https://picsum.photos/200/200?random=4',
        url: 'http://localhost:3000/4.mp3'
      },
      {
        id: 5,
        name: '起风了',
        artist: '买辣椒也用券',
        cover: 'https://picsum.photos/200/200?random=5',
        url: 'https://music.163.com/song/media/outer/url?id=1330348068.mp3'
      },
      {
        id: 6,
        name: '晴天',
        artist: '周杰伦',
        cover: 'https://picsum.photos/200/200?random=6',
        url: 'https://music.163.com/song/media/outer/url?id=167964.mp3'
      },
      {
          id: 7,
          name: "稻香",
          artist: "周杰伦",
          cover: "https://picsum.photos/200/200?random=4",
          url: "https://music.163.com/song/media/outer/url?id=167951.mp3"
      }
    ];
    this.setData({ songs });
  },

  onSongTap: function(e) {
    const song = e.currentTarget.dataset.song;
    // 跳转到播放器页面
    wx.navigateTo({
      url: '../player/player?song=' + JSON.stringify(song)
    });
  },

  onPlayIconTap: function(e) {
    e.stopPropagation();
    const song = e.currentTarget.dataset.song;
    wx.navigateTo({
      url: '../player/player?song=' + JSON.stringify(song)
    });
  }
});