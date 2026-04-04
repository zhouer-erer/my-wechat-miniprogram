// 美食页面逻辑
Page({
  data: {
    foodList: [
      {
        id: 1,
        name: '广州烧鹅',
        description: '广州传统名菜，皮脆肉嫩，肥而不腻，是粤菜中的代表菜品。',
        image: '../../images/广州烧鹅.jpg'
      },
      {
        id: 2,
        name: '白切鸡',
        description: '粤菜经典，以清淡著称，鸡肉嫩滑，蘸上姜葱酱，风味独特。',
        image: '../../images/白切鸡.jpg'
      },
      {
        id: 3,
        name: '虾饺',
        description: '广式点心的代表，晶莹剔透的皮包裹着鲜美的虾馅，口感丰富。',
        image: '../../images/虾饺.jpg'
      },
      {
        id: 4,
        name: '煲仔饭',
        description: '用瓦煲煮制的米饭，底部有香脆的锅巴，搭配各种配料，香气四溢。',
        image: '../../images/煲仔饭.jpg'
      },
      {
        id: 5,
        name: '云吞面',
        description: '广州传统面食，竹升面搭配鲜美的云吞，汤头浓郁。',
        image: '../../images/云吞面.jpg'
      },
      {
        id: 6,
        name: '肠粉',
        description: '广式早餐的代表，薄如蝉翼的米皮包裹着肉馅或虾仁，口感滑嫩。',
        image: '../../images/肠粉.jpg'
      },
      {
        id: 7,
        name: '叉烧包',
        description: '广式早茶四大天王之一，松软的面皮包裹着甜咸适口的叉烧馅。',
        image: '../../images/叉烧包.jpg'
      },
      {
        id: 8,
        name: '蛋挞',
        description: '广式茶点经典，酥脆的塔皮配上香滑的蛋浆，甜而不腻。',
        image: '../../images/蛋挞.jpg'
      },
      {
        id: 9,
        name: '艇仔粥',
        description: '广州传统粥品，以鱼片、油条、花生等配料熬制而成，鲜香可口。',
        image: '../../images/艇仔粥.jpg'
      },
      {
        id: 10,
        name: '双皮奶',
        description: '广州传统甜品，奶香浓郁，口感嫩滑，甜而不腻。',
        image: '../../images/双皮奶.jpg'
      },
      {
        id: 11,
        name: '牛杂',
        description: '广州街头小吃的代表，牛肚、牛肠等配以特制酱料，香气扑鼻。',
        image: '../../images/牛杂.jpg'
      },
      {
        id: 12,
        name: '姜撞奶',
        description: '广州传统甜品，姜汁与牛奶的完美结合，口感独特。',
        image: '../../images/姜撞奶.jpg'
      }
    ]
  },
  
  onLoad: function() {
    console.log('美食页面加载');
  }
});