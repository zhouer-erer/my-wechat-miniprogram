// 装修页面逻辑
Page({
  data: {
    shopList: [
      {
        id: 1,
        name: '星艺装饰',
        address: '广州市天河区珠江新城华夏路30号',
        phone: '020-88888888',
        image: '../../images/星艺装饰.jpg'
      },
      {
        id: 2,
        name: '名雕装饰',
        address: '广州市越秀区东风东路753号',
        phone: '020-66666666',
        image: '../../images/名雕装饰.jpg'
      },
      {
        id: 3,
        name: '东易日盛',
        address: '广州市海珠区新港东路1000号',
        phone: '020-77777777',
        image: '../../images/东易日盛.jpg'
      },
      {
        id: 4,
        name: '龙发装饰',
        address: '广州市白云区机场路585号',
        phone: '020-55555555',
        image: '../../images/龙发装饰.jpg'
      },
      {
        id: 5,
        name: '业之峰装饰',
        address: '广州市番禺区汉溪大道东300号',
        phone: '020-44444444',
        image: '../../images/业之峰装饰.jpg'
      }
    ]
  },
  
  onLoad: function() {
    console.log('装修页面加载');
  }
});