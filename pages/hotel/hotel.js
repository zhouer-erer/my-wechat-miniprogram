// 住宿页面逻辑
Page({
  data: {
    shopList: [
      {
        id: 1,
        name: '广州花园酒店',
        address: '广州市越秀区环市东路368号',
        price: '¥800-1500/晚',
        image: '../../images/广州花园酒店.jpg'
      },
      {
        id: 2,
        name: '白天鹅宾馆',
        address: '广州市荔湾区沙面南街1号',
        price: '¥600-1200/晚',
        image: '../../images/白天鹅宾馆.png'
      },
      {
        id: 3,
        name: '广州四季酒店',
        address: '广州市天河区珠江新城珠江西路5号',
        price: '¥1200-2500/晚',
        image: '../../images/广州四季酒店.jpg'
      },
      {
        id: 4,
        name: '广州柏悦酒店',
        address: '广州市天河区华夏路16号',
        price: '¥1000-2000/晚',
        image: '../../images/广州柏悦酒店.jpg'
      },
      {
        id: 5,
        name: '7天连锁酒店',
        address: '广州市各区均有分店',
        price: '¥150-300/晚',
        image: '../../images/7天连锁酒店.jpg'
      }
    ]
  },
  
  onLoad: function() {
    console.log('住宿页面加载');
  }
});