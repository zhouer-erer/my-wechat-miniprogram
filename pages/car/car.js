// 汽车页面逻辑
Page({
  data: {
    shopList: [
      {
        id: 1,
        name: '广物汽贸',
        address: '广州市天河区黄埔大道西668号',
        service: '汽车销售、维修、保养',
        image: '../../images/广物汽贸.jpg'
      },
      {
        id: 2,
        name: '广东中奥汽车',
        address: '广州市白云区机场路888号',
        service: '奥迪4S店、售后服务',
        image: '../../images/广东中奥汽车.jpg'
      },
      {
        id: 3,
        name: '广汽丰田第一店',
        address: '广州市海珠区广州大道南1601号',
        service: '丰田汽车销售、维修',
        image: '../../images/广汽丰田第一店.jpg'
      },
      {
        id: 4,
        name: '广州本田汽车',
        address: '广州市番禺区番禺大道北515号',
        service: '本田汽车销售、保养',
        image: '../../images/广州本田汽车.jpg'
      },
      {
        id: 5,
        name: '骏威汽车维修',
        address: '广州市越秀区先烈中路100号',
        service: '汽车维修、美容、改装',
        image: '../../images/骏威汽车维修.jpg'
      }
    ]
  },
  
  onLoad: function() {
    console.log('汽车页面加载');
  }
});