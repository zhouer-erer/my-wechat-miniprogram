Page({
  data: {
    recommendSongs: [],
    playlists: [],
    searchKeyword: '',
    currentDate: ''
  },

  onLoad: function() {
    this.loadRecommendSongs();
    this.loadPlaylists();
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

  onPlayIconTap: function(e) {
    e.stopPropagation();
    const song = e.currentTarget.dataset.song;
    wx.navigateTo({
      url: '../player/player?song=' + JSON.stringify(song)
    });
  },

  loadRecommendSongs: function() {
    // 模拟数据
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
      }
    ];
    this.setData({ recommendSongs: songs });
  },

  loadPlaylists: function() {
    // 模拟数据
    const playlists = [
      {
        id: 1,
        name: '热门流行',
        cover: 'https://picsum.photos/200/200?random=5',
        count: 50
      },
      {
        id: 2,
        name: '经典老歌',
        cover: 'https://picsum.photos/200/200?random=6',
        count: 30
      },
      {
        id: 3,
        name: '摇滚精选',
        cover: 'https://picsum.photos/200/200?random=7',
        count: 25
      },
      {
        id: 4,
        name: '轻音乐',
        cover: 'https://picsum.photos/200/200?random=8',
        count: 40
      }
    ];
    this.setData({ playlists: playlists });
  },

  onSearchInput: function(e) {
    this.setData({ searchKeyword: e.detail.value });
  },

  onSearch: function() {
    wx.showToast({
      title: '搜索: ' + this.data.searchKeyword,
      icon: 'none'
    });
  },

  onMoreClick: function() {
    wx.showToast({
      title: '更多功能开发中',
      icon: 'none'
    });
  },

  onSongTap: function(e) {
    const song = e.currentTarget.dataset.song;
    // 跳转到播放器页面
    wx.navigateTo({
      url: '../player/player?song=' + JSON.stringify(song)
    });
  },

  onPlaylistTap: function(e) {
    const playlist = e.currentTarget.dataset.playlist;
    // 跳转到播放列表页面
    wx.navigateTo({
      url: '../playlist/playlist?playlist=' + JSON.stringify(playlist)
    });
  },

  onMoreRecommend: function() {
    console.log('onMoreRecommend被调用');
    // 跳转到每日推荐页面
    wx.navigateTo({
      url: '/pages/daily/daily'
    });
  }
});