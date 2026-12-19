// 点播源（苹果CMS采集接口）
// 来源：https://0.12yue.de5.net/ 的 TVBox 接口备份（48 份配置中提取 80 个采集站）
// 2026-12-20 逐个实测：搜索→详情→m3u8 播放列表→视频分片 全部通的才写入。
// 原七七资源搜索已无响应，移除。
const CUSTOMER_SITES = {
    liangzi: {
        api: 'https://cj.lziapi.com/api.php/provide/vod',
        name: '量子资源',
    },
    ikun: {
        api: 'https://ikunzyapi.com/api.php/provide/vod',
        name: 'ikun资源',
    },
    modu: {
        api: 'https://caiji.moduapi.cc/api.php/provide/vod',
        name: '魔都资源',
    },
    modu2: {
        api: 'https://www.mdzyapi.com/api.php/provide/vod',
        name: '魔都资源2',
    },
    ruyi: {
        api: 'https://cj.rycjapi.com/api.php/provide/vod',
        name: '如意资源',
    },
    hongniu: {
        api: 'https://www.hongniuzy2.com/api.php/provide/vod',
        name: '红牛资源',
    },
    jinying: {
        api: 'https://jyzyapi.com/api.php/provide/vod',
        name: '金鹰资源',
    },
    changzhang: {
        api: 'https://api.changzhang.tv/api.php/provide/vod',
        name: '厂长资源',
    },
    zy360: {
        api: 'https://360zy.com/api.php/provide/vod',
        name: '360资源',
    },
    ddzy: {
        api: 'https://dd.jzcbed.xyz/api.php/provide/vod',
        name: 'DD资源',
    },
    iqiyi: {
        api: 'https://iqiyizyapi.com/api.php/provide/vod',
        name: '爱奇艺资源',
    },
    taopian: {
        api: 'https://taopianapi.com/cjapi/mc/vod/json/m3u8.html',
        name: '淘片资源',
    }
};

// 调用全局方法合并
if (window.extendAPISites) {
    window.extendAPISites(CUSTOMER_SITES);
} else {
    console.error("错误：请先加载 config.js！");
}
