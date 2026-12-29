---
title: WebGIS 學習筆記
description: "《你的地圖會說話？WebGIS 與 JavaScript 的情感交織》讀書筆記：從設計師的角度認識地圖 API、資料格式、定位查詢、展點與環域，以及群聚、熱區等地圖視覺化方式。"
date: 2022-07-20
tags:
  - WebGIS
  - GIS
  - 地圖
  - 資料視覺化
  - 學習筆記
category: design
draft: false
---

這是從舊稿整理回來的文章，原始發布日期已不可考，頁面上的日期是依書籍出版時間推估的。內容與截圖保留當時的樣子，只重新整理排版，並替換失效的連結。

## 前言

工作上常常會用到地圖套件，以前都沒有好好理解硬套設計，如果知道多一點原理，也許能設計出更棒的地圖體驗。

本篇文章主要是作為自己閱讀《你的地圖會說話？WebGIS 與 JavaScript 的情感交織》一書的[目錄](https://www.books.com.tw/products/0010926183 "另開新視窗"){target="_blank"}精簡筆記，輔以一些我自己的評論和網路上的資料，大家有興趣的話推薦可以直接購買書籍，在閱讀上會較易理解。

可以先參考作者在第 12 屆 iThome 鐵人賽發表的 [WebGIS 入門學習](https://ithelp.ithome.com.tw/users/20130604/ironman/3749 "另開新視窗"){target="_blank"}系列文章，內容 WebGIS 與 JavaScript 並重，而本書是較注重在前者的觀念、實戰。

## 什麼是 WebGIS

GIS 全名為 Geographic Information System，[地理資訊系統](https://zh.wikipedia.org/zh-tw/%E5%9C%B0%E7%90%86%E4%BF%A1%E6%81%AF%E7%B3%BB%E7%BB%9F "另開新視窗"){target="_blank"}。前面加上 Web 應該不難理解這是在網頁上的 GIS 系統。

開發 WebGIS 通常透過第三方的[應用程式介面](https://zh.wikipedia.org/zh-tw/%E5%BA%94%E7%94%A8%E7%A8%8B%E5%BA%8F%E6%8E%A5%E5%8F%A3 "另開新視窗"){target="_blank"}（Application Programming Interface，簡稱 API），較常見的有：

1. [Google Maps API](https://developers.google.com/maps?hl=zh-tw "另開新視窗"){target="_blank"}
2. [HERE Maps API](https://www.here.com/developer "另開新視窗"){target="_blank"}
3. [ArcGIS API for JavaScript](https://developers.arcgis.com/javascript/latest/ "另開新視窗"){target="_blank"}
4. [TGOS Map API](https://api.tgos.tw/TGOS_MAP_API/docs/site/web "另開新視窗"){target="_blank"}
5. [Leaflet API](https://leafletjs.com/ "另開新視窗"){target="_blank"}

書中提到的內容，都有這五種第三方 API 實作的範例，對新手非常友善。

我個人認為如果要練習的話，建議先把上述五種 API 比較一下彼此的優缺點、收費方式等，確定出一個適合自己的做深入研究，之後如果需要使用其他種方式，心裡也有個底在。

## 初始化地圖四步驟

1. 載入地圖
2. 新增容器
3. 設定容器大小
4. 初始化各項設定，例如座標、縮放、中心點等

## 資料格式

1. 向量：在地圖上通常是指點、線、面資料。
2. 網格：一格一格的正方形，通常用在底圖。

   OGC（Open Geospatial Consortium）制定標準，統一格式方便分享使用。常見規範有 GML、KML、WFS、WMS、WMTS。

3. 複合型：使用 KML（Keyhole Markup Language）、GeoJSON（使用 WGS84 坐標系統）。

## 定位查詢

1. 瀏覽器定位：

   [Geolocation Web API](https://www.w3schools.com/html/html5_geolocation.asp "另開新視窗"){target="_blank"}，目前主流瀏覽器應該都可以使用。

2. 坐標定位：

   例如前面提到的 WGS84 就是一種坐標系統，提供坐標取得定位點。台灣常用的有 TWD67、TWD97、WGS84，可參考[台灣常用坐標系統簡介](https://web.archive.org/web/20180923183431/http://blog.xuite.net:80/lwkntu/blog/364536963 "另開新視窗"){target="_blank"}（原網站已關閉，連到網頁典藏版本）。所以有時候可能需要借助坐標系統轉換工具使用。

   這邊插一下別的話題，以前我時常搞不懂應該是「坐標」還是「座標」。根據[「地圖新鮮事」的調查](https://www.facebook.com/RiChiTech/posts/1586187501428562/ "另開新視窗"){target="_blank"}，其實兩者通用，但是在測量領域，通常都還是會用「坐標」喔～

3. 地址定位：

   透過 Geocoding API 轉換成坐標即可達成，有些 API 有內建，有些則需要尋求第三方擴充。

4. 行政區定位：

   是一種面的行政區邊界資料，例如可以使用政府開放資料的[「鄉鎮市區界線（TWD97 經緯度）」](https://data.gov.tw/dataset/7441 "另開新視窗"){target="_blank"}資料集。

   我自己練習時曾經先把 .shp 檔轉成 GeoJSON，然後使用瀏覽器定位取得坐標，判斷我是不是在這個行政區內，然後再抓天氣資訊。不過我畢竟不是工程師，所以 code 寫很爛能用就好…

## 展點與環域

展點：很多點資料顯示在地圖上，例如我們常用 Google 地圖找「UBike」，就會顯示很多 YouBike 的站點。

::figure
  ![Google 地圖上台北市民權西路、雙連一帶，十多個紅色圖釘標出各個 YouBike 站點](/images/blog/52.webp)
  ::figcaption
    Google 地圖找「UBike」，就會顯示很多 YouBike 的站點。
  ::
::

在現實情境中，有時候還會需要將 Excel 或其他檔案上傳轉成 JSON 格式，這時候可能需要第三方來幫忙達成這個目的。

環域：可以當成在篩選資料，也就是指縣市某一個區域內的點、線、面資料的區域。

::figure
  ![Google 地圖以紅色虛線框出中崙里的範圍，範圍內維持原色，範圍外變暗](/images/blog/53.webp)
  ::figcaption
    台北市松山區中崙里
  ::
::

另外也很常見的應用是距離使用者半徑 XX 公里的餐廳，像這種就是將環域搭配定位點的應用。

繪圖事件：又有些時候，可能有一些功能是想要讓使用者自行圈出某一個區域，這種時候就叫做繪圖事件。有些 API 也有提供這些工具列。

## SQL Spatial 空間查詢

第七章在講 SQL，建議有需要的人把這章當作工具書就好，有需要用到的時候再來翻一翻。大意就是說從最源頭去篩選資料，這樣使用 API 取資料時，就不用耗費大量時間跟資源。

## 進階視覺化功能

很快的來到了最後一章，資料視覺化從大數據時代開始時也一起蓬勃發展。

好的資料呈現方式，可以讓讀者更容易掌握到重點，當然在地圖上也是可行的！現在就來看看一些來自 Tableau 官網收集的[地圖資料視覺化案例](https://www.tableau.com/learn/articles/interactive-map-and-data-visualization-examples "另開新視窗"){target="_blank"}：

::figure
  ![曼哈頓立體地圖，每個街區以紅色長條的高度表示人口，中城一帶的長條最高，下方可切換星期與時間](/images/blog/54.webp)
  ::figcaption
    [The invisible heartbeat of New York City](https://manpopex.us/ "另開新視窗"){target="_blank" lang="en"}：曼哈頓各街區在不同時段的人口變化
  ::
::

::figure
  ![美國夜間衛星地圖上布滿彩色圓點，顏色代表發電來源，大小代表發電容量，左側長條圖顯示天然氣的容量最高](/images/blog/55.webp)
  ::figcaption
    [U.S. electricity sources](https://www.carbonbrief.org/mapped-how-the-us-generates-electricity "另開新視窗"){target="_blank" lang="en"}：美國各地的發電來源與容量
  ::
::

::figure
  ![黑底世界地圖，黃色線條連接人口移出與移入的國家，藍色圓圈是淨移入，紅色圓圈是淨移出](/images/blog/56.webp)
  ::figcaption
    [Country-to-country net migration](https://web.archive.org/web/20180602062603/http://metrocosm.com/global-immigration-map/ "另開新視窗"){target="_blank" lang="en"}：國與國之間的淨遷徙人口（原網站已失效，連到網頁典藏版本）
  ::
::

當然這些是比較進階的視覺化方式，現在回歸到書中提到的幾種常見方式：

群聚：當某一個區域有太多點資料時，通常我們會使用群聚功能，直接顯示數量有多少的方式，當我們點擊後就會將地圖拉近，顯示點資料，如下所示：

::figure
  ![台北市地圖上，每個行政區各有一個紫色圓圈，寫著區名與租屋數量，例如中山區 4558 間](/images/blog/57.webp)
  ::figcaption
    591 租屋網：租屋群聚效果
  ::
::

客製化 icon：可以將點資料、群聚效果等換成自己設計的圖標。例如：

::figure
  ![羅斯福路一段周邊地圖，以藍色大樓圖標標示各個建案，圖標下方寫著價格](/images/blog/58.webp)
  ::figcaption
    樂居：實價登錄地圖
  ::
::

熱區：將資料以層級的方式顯示，使用顏色的變化來凸顯資料，如下：

::figure
  ![新北市地圖依行政範圍填上黃、橘、紅、紫等不同顏色，並標出多個事件位置](/images/blog/59.webp)
  ::figcaption
    新北災訊 E 點通
  ::
::

Marker 的動畫：有些 API 甚至可以辦到讓 Marker 跟著設定好的路線移動或是彈跳。

## 結語

[目錄](https://www.books.com.tw/products/0010926183 "另開新視窗"){target="_blank"}精簡筆記到此結束，書本內容有大量的教學，再次推薦大家可以買來讀，當工具書也可以，雖然網路上有很多資料都可以查得到，但書本的好處是會幫你梳理思考邏輯，這樣才不會看一看資料就忘光光。

寫到這邊我才想起以前曾經看過 [OXXO STUDIO 的 Google Maps API 教學](https://www.oxxostudio.tw/articles/201707/google-maps-1.html "另開新視窗"){target="_blank"}，如果你是想用這個 API 的話，可以先到這個網站學習。
