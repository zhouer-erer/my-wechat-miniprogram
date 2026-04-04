// 洗浴页面逻辑
Page({
  data: {
    shopList: [
      {
        id: 1,
        name: '水玲珑水疗会所',
        address: '广州市天河区天河路208号',
        hours: '24小时营业',
        image: '../../images/水玲珑水疗会所.jpg'
      },
      {
        id: 2,
        name: '九号行馆',
        address: '广州市越秀区环市东路368号',
        hours: '24小时营业',
        image: '../../images/九号行馆.jpg'
      },
      {
        id: 3,
        name: '水立方水疗',
        address: '广州市海珠区江南大道中168号',
        hours: '10:00-02:00',
        image: '../../images/水立方水疗.jpg'
      },
      {
        id: 4,
        name: '皇家水会',
        address: '广州市白云区白云大道北88号',
        hours: '24小时营业',
        image: '../../images/皇家水会.jpg'
      },
      {
        id: 5,
        name: '金色池塘',
        address: '广州市番禺区市桥街光明北路12号',
        hours: '10:00-24:00',
        image: '../../images/金色池塘.jpg'
      }
    ]
  },
  
  onLoad: function() {
    console.log('洗浴页面加载');
  }
});