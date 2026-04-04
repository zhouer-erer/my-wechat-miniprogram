// 学习页面逻辑
Page({
  data: {
    libraryList: [
      {
        id: 1,
        name: '广州图书馆',
        address: '广州市天河区珠江新城珠江东路4号',
        hours: '周二至周日 9:00-21:00，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20Library%2C%20modern%20building%2C%20city%20landmark&image_size=landscape_4_3'
      },
      {
        id: 2,
        name: '广东省立中山图书馆',
        address: '广州市越秀区文明路213号',
        hours: '周二至周日 9:00-17:30，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zhongshan%20Library%20of%20Guangdong%20Province%2C%20traditional%20Chinese%20architecture&image_size=landscape_4_3'
      },
      {
        id: 3,
        name: '广州市少年儿童图书馆',
        address: '广州市越秀区沿江中路298号',
        hours: '周二至周日 9:30-17:30，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20Children%27s%20Library%2C%20colorful%20building%2C%20child-friendly&image_size=landscape_4_3'
      },
      {
        id: 4,
        name: '广州大学图书馆',
        address: '广州市番禺区大学城外环西路230号',
        hours: '周一至周日 8:00-22:00',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20University%20Library%2C%20campus%20building%2C%20modern%20design&image_size=landscape_4_3'
      },
      {
        id: 5,
        name: '华南理工大学图书馆',
        address: '广州市天河区五山路381号',
        hours: '周一至周日 8:00-22:00',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=South%20China%20University%20of%20Technology%20Library%2C%20academic%20building&image_size=landscape_4_3'
      },
      {
        id: 6,
        name: '中山大学图书馆',
        address: '广州市海珠区新港西路135号',
        hours: '周一至周日 8:00-22:30',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sun%20Yat-sen%20University%20Library%2C%20grand%20academic%20building&image_size=landscape_4_3'
      },
      {
        id: 7,
        name: '暨南大学图书馆',
        address: '广州市天河区黄埔大道西601号',
        hours: '周一至周日 8:00-22:00',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jinan%20University%20Library%2C%20modern%20campus%20building&image_size=landscape_4_3'
      },
      {
        id: 8,
        name: '华南师范大学图书馆',
        address: '广州市天河区中山大道西55号',
        hours: '周一至周日 8:00-22:00',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=South%20China%20Normal%20University%20Library%2C%20academic%20architecture&image_size=landscape_4_3'
      },
      {
        id: 9,
        name: '广东外语外贸大学图书馆',
        address: '广州市白云区白云大道北2号',
        hours: '周一至周日 8:00-22:00',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangdong%20University%20of%20Foreign%20Studies%20Library%2C%20modern%20building&image_size=landscape_4_3'
      },
      {
        id: 10,
        name: '南沙区图书馆',
        address: '广州市南沙区丰泽西路与蕉门河绿道交叉口',
        hours: '周二至周日 9:00-18:00，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nansha%20District%20Library%2C%20modern%20public%20library%20building&image_size=landscape_4_3'
      },
      {
        id: 11,
        name: '黄埔区图书馆',
        address: '广州市黄埔区香雪大道中333号',
        hours: '周二至周日 9:00-18:00，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huangpu%20District%20Library%2C%20contemporary%20library%20architecture&image_size=landscape_4_3'
      },
      {
        id: 12,
        name: '番禺区图书馆',
        address: '广州市番禺区市桥街东兴路336号',
        hours: '周二至周日 9:00-18:00，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Panyu%20District%20Library%2C%20public%20library%20building&image_size=landscape_4_3'
      },
      {
        id: 13,
        name: '花都区图书馆',
        address: '广州市花都区公益北路6号',
        hours: '周二至周日 9:00-18:00，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huadu%20District%20Library%2C%20modern%20public%20library&image_size=landscape_4_3'
      },
      {
        id: 14,
        name: '增城区图书馆',
        address: '广州市增城区荔城街府佑路100号',
        hours: '周二至周日 9:00-18:00，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zengcheng%20District%20Library%2C%20public%20library%20building&image_size=landscape_4_3'
      },
      {
        id: 15,
        name: '从化区图书馆',
        address: '广州市从化区江埔街河东南路190号',
        hours: '周二至周日 9:00-18:00，周一 闭馆',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Conghua%20District%20Library%2C%20public%20library%20architecture&image_size=landscape_4_3'
      }
    ]
  },
  
  onLoad: function() {
    console.log('学习页面加载');
  }
});