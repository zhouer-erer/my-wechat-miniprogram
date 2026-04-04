// 结婚页面逻辑
Page({
  data: {
    shopList: [
      {
        id: 1,
        name: '金夫人婚纱摄影',
        type: '婚纱摄影',
        address: '广州市天河区天河路228号',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wedding%20photography%20studio%2C%20elegant%20bridal%20shop%2C%20romantic&image_size=landscape_4_3'
      },
      {
        id: 2,
        name: '广州花园酒店婚宴厅',
        type: '婚宴酒店',
        address: '广州市越秀区环市东路368号',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Luxury%20wedding%20banquet%20hall%2C%20elegant%20decor%2C%20chandeliers&image_size=landscape_4_3'
      },
      {
        id: 3,
        name: '天长地久婚庆策划',
        type: '婚庆策划',
        address: '广州市海珠区江南大道中154号',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wedding%20planning%20office%2C%20romantic%20decorations%2C%20flowers&image_size=landscape_4_3'
      },
      {
        id: 4,
        name: '周大福珠宝',
        type: '珠宝首饰',
        address: '广州市天河区天河城购物中心',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Luxury%20jewelry%20store%2C%20wedding%20rings%20display%2C%20elegant&image_size=landscape_4_3'
      },
      {
        id: 5,
        name: '广州香格里拉大酒店',
        type: '婚宴酒店',
        address: '广州市海珠区会展东路1号',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shangri-La%20wedding%20venue%2C%20luxury%20ballroom%2C%20grand%20hall&image_size=landscape_4_3'
      },
      {
        id: 6,
        name: '蒙娜丽莎婚纱摄影',
        type: '婚纱摄影',
        address: '广州市越秀区北京路168号',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Bridal%20photography%20studio%2C%20wedding%20dresses%2C%20elegant%20setting&image_size=landscape_4_3'
      },
      {
        id: 7,
        name: '喜临门婚庆',
        type: '婚庆策划',
        address: '广州市白云区机场路585号',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wedding%20decoration%20shop%2C%20flowers%20and%20balloons%2C%20celebration&image_size=landscape_4_3'
      },
      {
        id: 8,
        name: '老凤祥珠宝',
        type: '珠宝首饰',
        address: '广州市荔湾区上下九步行街',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20jewelry%20store%2C%20gold%20accessories%2C%20elegant&image_size=landscape_4_3'
      }
    ]
  },
  
  onLoad: function() {
    console.log('结婚页面加载');
  }
});