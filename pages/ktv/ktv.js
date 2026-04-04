// KTV页面逻辑
Page({
  data: {
    shopList: [
      {
        id: 1,
        name: '钱柜KTV',
        address: '广州市天河区天河路299号',
        hours: '12:00-06:00',
        image: '../../images/钱柜ktv.jpg'
      },
      {
        id: 2,
        name: '好乐迪KTV',
        address: '广州市越秀区北京路168号',
        hours: '12:00-05:00',
        image: '../../images/好乐迪ktv.jpg'
      },
      {
        id: 3,
        name: '纯K',
        address: '广州市海珠区江南西路1号',
        hours: '12:00-06:00',
        image: '../../images/纯K.jpg'
      },
      {
        id: 4,
        name: '堂会KTV',
        address: '广州市白云区机场路1399号',
        hours: '11:00-05:00',
        image: '../../images/堂会ktv.jpg'
      },
      {
        id: 5,
        name: '欢歌KTV',
        address: '广州市番禺区番禺大道北383号',
        hours: '13:00-04:00',
        image: '../../images/欢歌ktv.jpg'
      }
    ]
  },
  
  onLoad: function() {
    console.log('KTV页面加载');
  }
});