// 工作页面逻辑
Page({
  data: {
    jobList: [
      {
        id: 1,
        title: '前端开发工程师',
        company: '腾讯科技',
        salary: '15K-25K',
        address: '广州市天河区科韵路',
        tags: ['五险一金', '年终奖', '带薪年假']
      },
      {
        id: 2,
        title: '产品经理',
        company: '网易游戏',
        salary: '20K-35K',
        address: '广州市天河区科韵路',
        tags: ['弹性工作', '股票期权', '免费三餐']
      },
      {
        id: 3,
        title: 'UI设计师',
        company: '唯品会',
        salary: '12K-20K',
        address: '广州市海珠区琶洲',
        tags: ['周末双休', '节日福利', '定期体检']
      },
      {
        id: 4,
        title: 'Java开发工程师',
        company: '阿里巴巴',
        salary: '18K-30K',
        address: '广州市天河区珠江新城',
        tags: ['五险一金', '补充医疗', '住房补贴']
      },
      {
        id: 5,
        title: '销售经理',
        company: '恒大集团',
        salary: '10K-20K+提成',
        address: '广州市天河区珠江新城',
        tags: ['高提成', '旅游奖励', '晋升空间']
      },
      {
        id: 6,
        title: '会计',
        company: '广汽集团',
        salary: '8K-12K',
        address: '广州市番禺区',
        tags: ['国企', '稳定', '福利好']
      },
      {
        id: 7,
        title: '市场营销专员',
        company: '美的集团',
        salary: '8K-15K',
        address: '广州市顺德区',
        tags: ['大平台', '培训机会', '绩效奖金']
      },
      {
        id: 8,
        title: '客服专员',
        company: '京东',
        salary: '6K-10K',
        address: '广州市黄埔区',
        tags: ['五险一金', '餐补', '交通补贴']
      }
    ]
  },
  
  onLoad: function() {
    console.log('工作页面加载');
  }
});