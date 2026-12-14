<?php
return array (
  'basic' => 
  array (
    'color' => '#6CAD26',
    'title' => '无极短剧',
    'desc' => '免费观看短剧不付费',
    'desc_is' => '1',
    'static' => '',
    'static_is' => '0',
    'substatic' => '',
    'substatic_is' => '0',
    'foottips' => '',
    'foottips_is' => '1',
    'jscode' => '',
    'jscode_is' => '0',
    'paw_name' => '无极短剧',
    'paw_short_name' => '无极短剧',
    'paw_icon512' => '/template/wujiduanju/statics/app/icons/android-chrome-512x512.png',
    'paw_icon192' => '/template/wujiduanju/statics/app/icons/android-chrome-192x192.png',
  ),
  'poster' => 
  array (
    'lopimg' => '/template/wujiduanju/statics/images/load.png',
    'high' => '140',
    'radius' => '10',
  ),
  'other' => 
  array (
    'modeno' => '0',
    'rightno' => '0',
    'f12no' => '0',
    'iframeno' => '0',
    'selectno' => '0',
    'rightnotext' => '你知道的太多了！',
    'opgreytime' => '2024-02-22',
    'opgrey' => '0',
  ),
  'nav' => 
  array (
    'data' => 
    array (
      12 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '全部',
        'type' => '1',
        'val' => '1',
        'blank' => '0',
      ),
      0 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '犯罪',
        'type' => '1',
        'val' => '21',
        'blank' => '0',
      ),
      1 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '奇幻',
        'type' => '1',
        'val' => '22',
        'blank' => '0',
      ),
      8 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '灾难',
        'type' => '1',
        'val' => '23',
        'blank' => '0',
      ),
      9 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '悬疑',
        'type' => '1',
        'val' => '24',
        'blank' => '0',
      ),
      2 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '动作',
        'type' => '1',
        'val' => '6',
        'blank' => '0',
      ),
      3 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '科幻',
        'type' => '1',
        'val' => '8',
        'blank' => '0',
      ),
      10 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '爱情',
        'type' => '1',
        'val' => '7',
        'blank' => '0',
      ),
      11 => 
      array (
        'is' => '1',
        'icon' => '',
        'title' => '恐怖',
        'type' => '1',
        'val' => '9',
        'blank' => '0',
      ),
    ),
  ),
  'index' => 
  array (
    'data' => 
    array (
      5 => 
      array (
        'is' => '1',
        'title' => '最近热播',
        'block' => 'vod_list2',
        'type' => 'all',
        'by' => 'hits',
        'subval' => './index.php/vod/type/id/1.html',
      ),
      10 => 
      array (
        'is' => '1',
        'title' => '1号广告',
        'block' => 'vod_ad',
        'type' => '1',
        'by' => 'time',
        'subval' => '3',
      ),
      0 => 
      array (
        'is' => '1',
        'title' => '推荐分类',
        'block' => 'vod_list',
        'type' => '1,2,3,4',
        'by' => 'time_add',
        'subval' => '',
      ),
      13 => 
      array (
        'is' => '1',
        'title' => '最近更新',
        'block' => 'vod_list',
        'type' => '1,2,3,4',
        'by' => 'time',
        'subval' => '',
      ),
      12 => 
      array (
        'is' => '1',
        'title' => '排行榜',
        'block' => 'vod_list',
        'type' => '1,2,3,4',
        'by' => 'time_add',
        'subval' => '',
      ),
    ),
  ),
  'navfoot' => 
  array (
    'data' => 
    array (
      0 => 
      array (
        'is' => '1',
        'icon' => 'icon-home',
        'title' => '首页',
        'type' => 'web',
        'val' => '/',
        'blank' => '0',
      ),
      1 => 
      array (
        'is' => '1',
        'icon' => 'icon-menu',
        'title' => '分类',
        'type' => '1',
        'val' => '1',
        'blank' => '0',
      ),
      2 => 
      array (
        'is' => '1',
        'icon' => 'icon-favorite',
        'title' => '推荐',
        'type' => 'url',
        'val' => 'label/hot',
        'blank' => '0',
      ),
      3 => 
      array (
        'is' => '1',
        'icon' => 'icon-time',
        'title' => '历史',
        'type' => 'url',
        'val' => 'label/history',
        'blank' => '0',
      ),
    ),
  ),
  'dialog' => 
  array (
    'data' => 
    array (
      0 => 
      array (
        'is' => '1',
        'id' => 'Weixin',
        'title' => '联系客服',
        'class' => 'center',
        'code' => '<div class="text-center"><p><img src="/template/shoutu30/img/weixin.jpg" /></p><p>微信扫一扫联系我们</p></div>',
      ),
    ),
  ),
  'play' => 
  array (
    'data' => 
    array (
      0 => 
      array (
        'is' => '1',
        'title' => '猜你喜欢',
        'block' => 'vod_list2',
        'type' => 'all',
        'by' => 'time',
        'subval' => '',
      ),
      1 => 
      array (
        'is' => '1',
        'title' => '图片广告',
        'block' => 'vod_ad',
        'type' => '1',
        'by' => '',
        'subval' => '',
      ),
    ),
  ),
  'ad' => 
  array (
    'data' => 
    array (
      1 => 
      array (
        'is' => '1',
        'title' => '首页1号',
        'url' => '#',
        'img' => '/template/wujiduanju/statics/images/adadad.png',
        'val' => '',
        'blank' => '0',
      ),
    ),
  ),
  'seo1' => 
  array (
    'title' => '[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
    'diy' => '1',
  ),
  'seo0' => 
  array (
    'title' => '[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
  ),
  'seo10' => 
  array (
    'title' => '视频首页-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
    'diy' => '',
  ),
  'seo14' => 
  array (
    'title' => '[vod_name]-在线观看-[vod_area][vod_year][vod_class]片-[site_name]',
    'key' => '[site_keywords],[vod_class]',
    'des' => '[vod_blurb]',
    'diy' => '',
  ),
  'seo15' => 
  array (
    'title' => '[vod_name]-在线观看在线下载-[vod_area][vod_year][vod_class]片-[site_name]',
    'key' => '[site_keywords],[vod_class]',
    'des' => '[vod_blurb]',
  ),
  'seo11' => 
  array (
    'title' => '[type_name]-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
  ),
  'seo30' => 
  array (
    'title' => '专题首页-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
  ),
  'seo12' => 
  array (
    'title' => '[type_name]-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
  ),
  'seo13' => 
  array (
    'title' => '搜索结果-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
  ),
  'seo31' => 
  array (
    'title' => '[topic_name]-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[topic_blurb]',
  ),
  'seo2' => 
  array (
    'title' => '网站地图-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
  ),
  'seo4' => 
  array (
    'title' => '留言板-[site_name]',
    'key' => '[site_keywords]',
    'des' => '[site_description]',
  ),
  'set' => 
  array (
    'seatext' => '我想赚几个亿很合理吧',
    'seatext_is' => '1',
    'seahot' => '战狼,流浪地球',
    'seahot_is' => '1',
    'topadjs' => '',
    'topadjs_is' => '0',
    'footadjs' => '',
    'footadjs_is' => '0',
    'footcode' => '',
    'footcode_is' => '0',
  ),
  'module' => 
  array (
    'data' => 
    array (
      0 => 
      array (
        'is' => '1',
        'title' => '男频爽剧',
        'desc' => '男生都爱看的',
        'type' => 'url',
        'val' => 'label/boy',
        'level' => '1',
        'blank' => '0',
      ),
      1 => 
      array (
        'is' => '1',
        'title' => '女频爽剧',
        'desc' => '女生都爱看的',
        'type' => 'url',
        'val' => 'label/girl',
        'level' => '2',
        'blank' => '0',
      ),
    ),
  ),
);