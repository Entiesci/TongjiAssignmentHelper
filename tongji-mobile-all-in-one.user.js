// ==UserScript==
// @name         同济 1 系统手机适配（全量）
// @namespace    local.tongji.mobile
// @version      2.0.40
// @author       eirikr
// @license      MIT
// @copyright    2026, eirikr
// @description  1.tongji.edu.cn 手机端布局适配；通知标题完整显示；多标签栏默认隐藏可点击展开；点击校徽回首页；自动关闭“学生不可使用未审核列表功能”提示
// @match        https://1.tongji.edu.cn/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  /* ================= 手机端 CSS ================= */
  const MOBILE_CSS = `
    @media (max-width: 768px) {
      /* ---------- 基础：整页改为纵向弹性布局 ---------- */
      html,
      body {
        height: 100%;
        overflow-x: hidden !important;
        -webkit-text-size-adjust: 100%;
      }

      #app {
        height: 100%;
      }

      #app > div[data-v-f9858724] {
        display: block !important;
        height: 100%;
      }

      #app > div > div[data-v-0010d602] {
        display: flex !important;
        flex-direction: column;
        height: 100% !important;
        overflow: hidden;
      }

      /* ---------- 细滚动条 ---------- */
      ::-webkit-scrollbar {
        width: 4px !important;
        height: 4px !important;
      }

      ::-webkit-scrollbar-track {
        background: transparent !important;
      }

      ::-webkit-scrollbar-thumb {
        border-radius: 4px !important;
        background: rgba(144, 147, 153, 0.45) !important;
        box-shadow: none !important;
      }

      ::-webkit-scrollbar-thumb:hover {
        background: rgba(144, 147, 153, 0.65) !important;
      }

      ::-webkit-scrollbar-corner {
        background: transparent !important;
      }

      @supports (-moz-appearance: none) {
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(144, 147, 153, 0.45) transparent;
        }
      }

      /* ---------- 顶栏 ---------- */
      .edu-header {
        position: fixed !important;
        top: 0 !important;
        right: 0 !important;
        left: 0 !important;
        z-index: 3000;
        display: flex !important;
        flex: 0 0 52px;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 52px !important;
        padding: 0 8px !important;
        background: transparent !important;
        box-shadow: none !important;
      }

      .edu-header::before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: -1;
        background: rgba(255, 255, 255, 0.72);
        -webkit-backdrop-filter: blur(14px) saturate(1.4);
        backdrop-filter: blur(14px) saturate(1.4);
        box-shadow: 0 1px 0 rgba(20, 40, 80, 0.06);
        pointer-events: none;
      }

      .edu-header .edu-header-left {
        display: flex;
        flex: 1 1 auto;
        align-items: center;
        float: none !important;
        min-width: 0;
        padding: 0 !important;
      }

      .edu-header .edu-header-left .float-left {
        display: flex;
        flex: 0 0 34px;
        align-items: center;
        float: none !important;
      }

      .edu-header .show-menus-btn {
        flex: 0 0 34px;
        width: 34px !important;
        height: 34px !important;
        margin: 0 2px 0 0 !important;
        background-position: center !important;
        background-repeat: no-repeat !important;
        background-size: 20px 20px !important;
        transform: none !important;
      }

      .edu-header .edu-header-logo {
        position: absolute !important;
        top: 50% !important;
        left: 50% !important;
        float: none !important;
        width: 114px !important;
        height: 26px !important;
        background-position: left center !important;
        background-repeat: no-repeat !important;
        background-size: auto 26px !important;
        transform: translate(-50%, -50%) !important;
        cursor: pointer;
      }

      .edu-header .edu-header-right {
        display: flex !important;
        flex: 0 0 auto;
        align-items: center;
        float: none !important;
        height: 100% !important;
        margin-left: auto;
      }

      .edu-header .edu-header-right .benchHeader {
        display: none !important;
      }

      .edu-header .edu-header-right .edu-item {
        margin-left: 2px !important;
      }

      .edu-header .edu-header-right .edu-item .el-dropdown {
        font-size: 13px;
        line-height: 1;
      }

      .edu-header .edu-header-right .edu-item .el-dropdown > span {
        display: inline-flex;
        align-items: center;
        max-width: 72px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        vertical-align: middle;
      }

      .edu-header .edu-header-right .edu-item .el-dropdown-menu {
        right: 0 !important;
        left: auto !important;
      }

      /* 隐藏顶栏“中文”语言切换 */
      .edu-header .edu-header-right .edu-item .el-dropdown:has(.lang-text) {
        display: none !important;
      }

      .edu-msgContent {
        width: 34px !important;
        height: 34px !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      .edu-msgContent .bellbadge .edu-msg {
        width: 20px;
        height: 20px;
      }

      /* 消息面板在手机上铺满可用宽度，避免 368px 固定宽度溢出 */
      .edu-msgContent .edu-msgBox {
        position: fixed !important;
        top: 56px !important;
        right: 8px !important;
        bottom: 16px !important;
        left: 8px !important;
        width: auto !important;
        height: auto !important;
        margin-left: 0 !important;
        padding: 16px !important;
        border-radius: 12px !important;
        z-index: 2600 !important;
      }

      .edu-msgContent .edu-msgBox::after {
        display: none !important;
      }

      /* ---------- 顶部菜单：一级图标矩阵 + 点击后弹窗显示二级菜单 ---------- */
      .edu-header .edu-menus-box {
        position: fixed !important;
        top: 52px !important;
        right: 0 !important;
        bottom: 0 !important;
        left: 0 !important;
        width: 100% !important;
        height: auto !important;
        overflow: hidden !important;
        background: rgba(255, 255, 255, 0.72) !important;
        -webkit-backdrop-filter: blur(16px) saturate(1.4);
        backdrop-filter: blur(16px) saturate(1.4);
        box-shadow: none !important;
        z-index: 2500 !important;
      }

      .edu-menus-box .menus-box {
        position: relative;
        width: 100% !important;
        height: 100% !important;
      }

      .edu-menus-box .menus-box .el-dialog__headerbtn {
        top: 8px !important;
        right: 8px !important;
        width: 34px;
        height: 34px;
        padding: 0 !important;
        z-index: 30;
        border-radius: 50%;
        background: #f2f5f9 !important;
      }

      .edu-menus-box .menus-box .el-cascader-panel {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        border: 0 !important;
        background: transparent !important;
      }

      /* 一级菜单：图标矩阵 */
      .edu-menus-box .menus-box .el-cascader-menu:first-child {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        height: 100% !important;
        background: transparent !important;
        border-right: 0 !important;
        box-sizing: border-box;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-menu__list {
        display: grid !important;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        align-content: start;
        padding: 56px 12px 24px !important;
        box-sizing: border-box;
      }

      /* 矩阵模式不显示搜索框 */
      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-menu__list > div:first-child {
        display: none !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node {
        display: flex !important;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: auto !important;
        height: 92px !important;
        margin: 0 !important;
        padding: 8px 4px !important;
        border: 1px solid #eef1f5;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.78);
        line-height: 1.25 !important;
        text-align: center;
        box-sizing: border-box;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node:focus,
      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node:hover {
        background: rgba(255, 255, 255, 0.78) !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node:active {
        background: #dbeafe !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node.is-active,
      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node.in-active-path {
        background: rgba(255, 255, 255, 0.78) !important;
      }

      .edu-menus-box .menus-box,
      .edu-menus-box .menus-box .el-cascader-node {
        -webkit-tap-highlight-color: transparent !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node .el-cascader-node__label {
        display: block !important;
        width: 100%;
        margin-top: 6px;
        overflow: hidden !important;
        font-size: 12px !important;
        line-height: 1.3 !important;
        color: #2b3b4e !important;
        text-align: center;
        text-overflow: clip !important;
        white-space: normal !important;
        word-break: break-word;
        display: -webkit-box !important;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node .el-cascader-node__postfix {
        display: none !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-node .tj-menu-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 34px;
        font-size: 28px;
        line-height: 1;
        pointer-events: none;
      }

      /* “其它”分组标题 */
      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-menu__list > .tj-menu-other-title {
        grid-column: 1 / -1;
        height: auto !important;
        margin: 8px 2px 0 !important;
        padding: 10px 2px 2px !important;
        border: 0 !important;
        border-top: 1px solid #e9eef5 !important;
        border-radius: 0 !important;
        background: transparent !important;
        color: #8a94a3 !important;
        font-size: 13px !important;
        font-weight: 600;
        line-height: 1.4 !important;
        text-align: left !important;
        cursor: default;
        pointer-events: none;
        box-sizing: border-box;
      }

      /* “其它”分组：平铺列表 */
      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-menu__list > .el-cascader-node.tj-menu-other-item {
        grid-column: 1 / -1;
        flex-direction: row !important;
        justify-content: flex-start !important;
        width: 100% !important;
        height: 46px !important;
        padding: 0 12px !important;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.78);
        text-align: left;
        box-sizing: border-box;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-menu__list > .el-cascader-node.tj-menu-other-item .tj-menu-icon {
        flex: 0 0 28px;
        width: 28px !important;
        height: 28px !important;
        margin-right: 8px;
        font-size: 20px !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-cascader-menu__list > .el-cascader-node.tj-menu-other-item .el-cascader-node__label {
        display: block !important;
        width: auto !important;
        margin-top: 0 !important;
        font-size: 13px !important;
        line-height: 1.3 !important;
        text-align: left !important;
        -webkit-line-clamp: 1 !important;
      }

      /* 弹窗遮罩 */
      .edu-menus-box .menus-box.tj-menu-popup-open::before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background: rgba(15, 23, 42, 0.32);
        z-index: 10;
      }

      /* 二级及以下菜单弹窗 */
      .edu-menus-box .menus-box .el-cascader-menu:nth-child(n+2) {
        display: none !important;
        position: absolute !important;
        top: 50% !important;
        left: 50% !important;
        width: min(320px, calc(100% - 32px)) !important;
        max-width: calc(100% - 32px) !important;
        height: auto !important;
        max-height: 74% !important;
        overflow: hidden !important;
        border: 0 !important;
        border-radius: 16px !important;
        background: rgba(255, 255, 255, 0.9) !important;
        box-shadow: 0 16px 48px rgba(20, 40, 80, 0.24) !important;
        transform: translate(-50%, -50%) !important;
        z-index: 20 !important;
      }

      .edu-menus-box .menus-box.tj-menu-popup-open .el-cascader-menu:nth-child(n+2).tj-menu-active-col {
        display: flex !important;
        flex-direction: column !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:nth-child(n+2)::before {
        content: attr(data-menu-title);
        flex: 0 0 auto;
        padding: 14px 46px 10px 46px;
        overflow: hidden;
        border-bottom: 1px solid #eef1f5;
        background: #fff;
        color: #2b3b4e;
        font-size: 15px;
        font-weight: 600;
        line-height: 1.4;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .edu-menus-box .menus-box .el-cascader-menu:nth-child(n+2) .el-scrollbar {
        flex: 1 1 auto !important;
        height: auto !important;
        min-height: 0;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch;
      }

      .edu-menus-box .menus-box .el-cascader-menu:nth-child(n+2) .el-scrollbar__wrap {
        height: auto !important;
        max-height: none !important;
        overflow-y: visible !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:nth-child(n+2) .el-cascader-menu__list {
        padding: 6px 6px 12px !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:nth-child(n+2) .el-cascader-node {
        height: 44px;
        padding: 0 24px 0 12px !important;
        border-radius: 8px;
        line-height: 44px;
        font-size: 14px;
      }

      .edu-menus-box .menus-box .el-cascader-menu:nth-child(n+2) .el-cascader-node__label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .edu-menus-box .menus-box .tj-menu-popup-close,
      .edu-menus-box .menus-box .tj-menu-popup-back {
        position: absolute !important;
        top: 8px !important;
        z-index: 25;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: #f2f5f9;
        color: #606266;
        font-size: 18px;
        line-height: 1;
        cursor: pointer;
      }

      .edu-menus-box .menus-box .tj-menu-popup-close {
        right: 8px !important;
      }

      .edu-menus-box .menus-box .tj-menu-popup-back {
        left: 8px !important;
        font-size: 20px;
      }

      .edu-menus-box .menus-box .el-cascader-menu__wrap,
      .edu-menus-box .menus-box .el-scrollbar {
        height: 100% !important;
      }

      .edu-menus-box .menus-box .el-scrollbar__wrap {
        height: 100% !important;
        overflow-x: hidden !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-scrollbar {
        height: 100% !important;
      }

      .edu-menus-box .menus-box .el-cascader-menu:first-child .el-scrollbar__wrap {
        height: 100% !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
      }

      /* ---------- 多标签栏：默认隐藏，点击顶栏“标签”按钮展开/收起 ---------- */
      .tab-nav {
        display: none !important;
      }

      .tj-tab-toggle {
        display: inline-flex !important;
        flex: 0 0 auto;
        align-items: center;
        justify-content: center;
        height: 28px;
        margin-left: 4px;
        padding: 0 8px;
        border: 0;
        border-radius: 14px;
        background: #eef4ff;
        color: #2f6fdb;
        font-size: 12px;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        box-sizing: border-box;
      }

      .tj-tab-toggle::after {
        content: "▾";
        margin-left: 3px;
        font-size: 10px;
      }

      .tj-tab-toggle.is-open {
        background: #3a7fe8;
        color: #fff;
      }

      .tj-tab-toggle.is-open::after {
        content: "▴";
      }

      html.tj-tabs-open .tab-nav {
        position: fixed !important;
        top: 52px !important;
        right: 0 !important;
        left: 0 !important;
        z-index: 2999;
        display: block !important;
        flex: 0 0 auto !important;
        width: 100% !important;
        height: auto !important;
        margin-top: 0 !important;
        overflow: visible !important;
        background: rgba(255, 255, 255, 0.72) !important;
        -webkit-backdrop-filter: blur(16px) saturate(1.4);
        backdrop-filter: blur(16px) saturate(1.4);
        border-bottom: 2px solid #3a7fe8;
        box-shadow: 0 1px 0 rgba(20, 40, 80, 0.06);
      }

      html.tj-tabs-open .tab-nav .el-tabs__header {
        width: 100%;
        height: auto !important;
        margin: 0 !important;
        border-bottom: 0 !important;
        background: transparent !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__nav-wrap {
        width: 100%;
        height: auto !important;
        margin-bottom: 0 !important;
        overflow: visible !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__nav-scroll {
        height: auto !important;
        overflow: visible !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__nav {
        display: flex !important;
        flex-wrap: wrap !important;
        align-items: flex-end;
        gap: 0 4px;
        width: 100% !important;
        height: auto !important;
        padding: 4px 6px 0 !important;
        border: 0 !important;
        box-sizing: border-box;
        transform: none !important;
        white-space: normal !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__item {
        display: inline-flex !important;
        flex: 0 0 auto;
        align-items: center;
        height: 32px !important;
        margin-top: 0 !important;
        margin-left: 0 !important;
        margin-bottom: 4px !important;
        padding: 0 12px !important;
        border-radius: 999px !important;
        font-size: 13px !important;
        line-height: 32px !important;
      }

      html.tj-tabs-open .tab-nav[data-v-8ad11f86] .el-tabs__item {
        padding: 0 12px !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__item .conClass {
        display: inline-flex;
        align-items: center;
        position: static !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__item .el-icon-refresh {
        display: none !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__item .tabClass {
        margin-left: 0 !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__item .el-icon-close {
        position: static !important;
        top: auto !important;
        left: auto !important;
        display: none;
        margin-left: 4px;
        font-size: 12px !important;
      }

      html.tj-tabs-open .tab-nav .el-tabs__item.is-active .el-icon-close {
        display: inline-block;
      }

      html.tj-tabs-open .tab-nav .el-tabs__content {
        display: none !important;
      }

      .right-menu {
        z-index: 4000 !important;
      }

      /* ---------- 主容器：统一滚动区 ---------- */
      .edu-container {
        flex: 1 1 auto;
        width: 100% !important;
        height: auto !important;
        min-height: 0;
        padding-top: 52px !important;
        box-sizing: border-box;
        overflow-x: hidden !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch;
      }

      /* 旧版页面：隐藏左侧菜单，使用顶栏的全局菜单浮层导航 */
      .edu-container > .left-side,
      .edu-container > .toggle-menu-btn,
      .toggle-menu-btn {
        display: none !important;
      }

      .edu-container > .el-main {
        flex: 1 1 auto;
        width: 100% !important;
        min-width: 0;
        padding: 10px 10px 24px !important;
        overflow: visible !important;
      }

      .edu-container > .el-main > .edu-page-warp {
        padding-bottom: 16px;
      }

      /* ---------- 工作台 ---------- */
      .benchPage {
        display: block !important;
        min-height: 100%;
        padding-bottom: 16px;
        background: #edf1f5;
      }

      .benchPage > .el-container {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;
        padding: 10px 10px 0 !important;
        box-sizing: border-box !important;
      }

      .benchPage > .el-container > .el-main {
        order: 2;
        flex: none !important;
        width: 100% !important;
        padding: 0 !important;
        overflow: visible !important;
        box-sizing: border-box;
      }

      .benchPage > .el-container > .el-aside {
        display: contents !important;
        flex: none !important;
        width: 100% !important;
        padding: 0 !important;
        overflow: visible !important;
        box-sizing: border-box;
      }

      /* 快捷访问置顶，帮助中心保持在其他内容之后 */
      .benchPage > .el-container > .el-aside > .blockContent:first-child {
        order: 1;
      }

      .benchPage > .el-container > .el-aside > .blockContent.helpBox {
        order: 3;
      }

      .benchPage .blockContent {
        margin-bottom: 12px !important;
        padding: 14px 12px 16px !important;
        border-radius: 12px !important;
      }

      .benchPage .blockContent .blockTitle {
        margin-bottom: 10px !important;
      }

      .benchPage .blockContent .blockTitle .title {
        font-size: 15px !important;
        line-height: 20px !important;
      }

      .benchPage .blockContent.calendarContent {
        display: block !important;
        margin-top: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
      }

      .benchPage .blockContent.calendarContent .calendarBox {
        width: 100% !important;
      }

      .benchPage .blockContent.calendarContent .calendarBox .calendar {
        min-width: 0 !important;
        padding: 12px 12px 10px !important;
        background-size: cover !important;
        background-position: center !important;
      }

      /* 隐藏日历左侧周次栏，把宽度留给 7 列日期 */
      .calendar .weenkClass {
        display: none !important;
      }

      .calendar .calendar-tools {
        height: 34px !important;
        margin-bottom: 2px !important;
        font-size: 18px !important;
        line-height: 34px !important;
      }

      .calendar .calendar-info {
        padding-top: 3px !important;
        font-size: 15px !important;
      }

      .calendar .calendar-info div.month .month-inner > span {
        font-size: 15px !important;
      }

      .calendar table {
        font-size: 13px;
      }

      .calendar td {
        font-size: 13px !important;
      }

      .calendar td.week {
        height: 28px;
        font-size: 11px !important;
      }

      .calendar td span {
        width: 28px !important;
        height: 28px !important;
        margin: 0 auto 14px !important;
        font-size: 14px !important;
        line-height: 28px !important;
      }

      .calendar td .course_point {
        top: 27px !important;
      }

      .calendar td .course_point_festival {
        top: 38px !important;
      }

      .benchPage .blockContent.calendarContent .approvalTask {
        width: 100% !important;
        padding: 14px 12px 12px !important;
        overflow: visible !important;
      }

      .benchPage .blockContent.calendarContent .approvalTask .stepsBox {
        right: auto !important;
        display: block !important;
        height: auto !important;
        max-height: none !important;
        padding: 0 0 0 62px !important;
        overflow: visible !important;
      }

      .benchPage .blockContent.calendarContent .approvalTask .stepsBox .el-timeline .el-timeline-item {
        font-size: 12px !important;
        line-height: 1.5 !important;
      }

      .benchPage .blockContent.calendarContent .approvalTask .stepsBox .el-timeline .el-timeline-item__wrapper {
        top: 0 !important;
        margin-bottom: 12px !important;
        padding-left: 24px !important;
      }

      .benchPage .blockContent.calendarContent .approvalTask .stepsBox .el-timeline .el-timeline-item__timestamp {
        width: 52px;
        margin-top: 8px !important;
        margin-left: -82px !important;
        font-size: 12px !important;
        text-align: right;
        white-space: nowrap;
      }

      .benchPage .blockContent.calendarContent .approvalTask .stepsBox .el-timeline .el-timeline-item .timeLineItem {
        padding: 6px 8px !important;
        line-height: 1.6 !important;
        word-break: break-word;
      }

      .benchPage .blockContent.calendarContent .approvalTask .stepsBox .el-timeline .el-timeline-item .timeLineItem .el-button {
        margin: 0 4px 2px 0 !important;
        font-size: 11px !important;
        line-height: 1.4 !important;
      }

      .benchPage .blockContent.calendarContent .approvalTask .courseWBox {
        height: auto !important;
        max-height: none !important;
        margin-top: 10px !important;
        padding: 10px 0 0 !important;
        overflow: visible !important;
      }

      /* 待办事项为空时，保留空状态插画的高度，避免只剩顶部一条灰条 */
      .benchPage .blockContent.calendarContent .approvalTask .courseWBox.noData {
        height: 130px !important;
        min-height: 130px !important;
        overflow: hidden !important;
      }

      /* 通知公告：标题可换行，日期另起一行 */
      .benchPage .blockContent .noticeList .scroll_block.fixHeight2 {
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
        padding-right: 0 !important;
      }

      /* 手机端只展示前 6 条通知，其余通过“更多”查看 */
      .benchPage .blockContent .noticeList .scroll_block.fixHeight2 li:nth-child(n + 7) {
        display: none !important;
      }

      .benchPage .blockContent .noticeList li.announcement-info {
        align-items: flex-start !important;
        padding-bottom: 10px !important;
        line-height: 1.45 !important;
      }

      .benchPage .blockContent .noticeList li .info-tip {
        flex: 0 0 18px;
        width: 18px !important;
        margin: 2px 4px 0 0 !important;
      }

      .benchPage .blockContent .noticeList li .info-tip .topping {
        width: 16px;
        height: 16px;
      }

      .benchPage .blockContent .noticeList li .info-content {
        flex: 1 1 auto;
        height: auto !important;
        min-width: 0;
        margin-right: 0 !important;
        overflow: visible !important;
        font-size: 13px !important;
        line-height: 1.45 !important;
        text-overflow: clip !important;
        white-space: normal !important;
        word-break: break-word;
      }

      .benchPage .blockContent .noticeList li .date {
        flex: 0 0 auto;
        margin-left: 6px;
        font-size: 11px !important;
        line-height: 1.6 !important;
        white-space: nowrap;
      }

      /* 快捷访问 */
      .benchPage .el-aside .blockContent {
        height: auto !important;
        min-height: 0 !important;
        margin-bottom: 12px !important;
      }

      .benchPage .blockContent .shortcut {
        justify-content: flex-start !important;
        gap: 0 !important;
      }

      .benchPage .blockContent .shortcut .itemClass {
        width: 25% !important;
        margin: 0 0 10px 0 !important;
        padding: 0 4px !important;
        box-sizing: border-box;
      }

      .benchPage .blockContent .shortcut .itemClass .imgclass {
        width: 100% !important;
        height: 66px !important;
        object-fit: contain;
        border-radius: 10px !important;
      }

      .benchPage .blockContent .shortcut .itemClass .checkSpan {
        display: block;
        width: 100% !important;
        max-width: 100% !important;
        min-height: 28px;
        height: auto !important;
        overflow: visible !important;
        font-size: 11px !important;
        line-height: 1.3 !important;
        text-overflow: clip !important;
        white-space: normal !important;
        word-break: break-word;
      }

      /* 帮助中心 */
      .benchPage .aside .helpBox {
        height: auto !important;
        min-height: 0 !important;
      }

      .helpBox .searchBar {
        position: relative;
        display: block;
        margin-bottom: 12px !important;
      }

      .helpBox .searchBar > .el-input {
        display: flex !important;
        width: 100% !important;
      }

      .helpBox .searchBar .el-input-group {
        display: flex !important;
        align-items: stretch;
        width: 100% !important;
      }

      .helpBox .searchBar .el-input-group__prepend {
        display: flex !important;
        flex: 0 0 44px !important;
        align-items: center;
        width: 44px !important;
        padding: 0 !important;
        border: 1px solid #dcdfe6;
        border-right: 0;
        border-radius: 4px 0 0 4px;
        background: #fff;
        box-sizing: border-box;
      }

      .helpBox .searchBar .el-input-group__prepend .el-select {
        width: 100% !important;
      }

      .helpBox .searchBar .el-input-group__prepend .el-input {
        width: 100% !important;
      }

      .helpBox .searchBar .el-input-group__prepend .el-input__inner {
        width: 100% !important;
        height: 32px !important;
        padding: 0 20px 0 4px !important;
        border: 0 !important;
        background: transparent !important;
        color: transparent !important;
        -webkit-text-fill-color: transparent !important;
        caret-color: transparent !important;
        font-size: 12px !important;
        line-height: 32px !important;
      }

      .helpBox .searchBar .el-input-group > .el-input__inner {
        flex: 1 1 auto;
        width: auto !important;
        min-width: 0;
        height: 32px !important;
        padding-right: 34px !important;
        border-radius: 0 4px 4px 0 !important;
        line-height: 32px !important;
      }

      .helpBox .searchBar .search.el-button {
        position: absolute !important;
        top: 0 !important;
        right: 2px !important;
        flex: 0 0 32px;
        width: 32px !important;
        height: 32px !important;
        padding: 0 !important;
      }

      .benchPage .aside .helpBox .listBox {
        position: static !important;
        width: 100% !important;
        height: auto !important;
        max-height: 280px;
        margin-top: 8px;
        overflow-x: hidden !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch;
      }

      .benchPage .aside .helpBox .listBox .listItem {
        display: flex;
        align-items: flex-start;
        gap: 6px;
        width: 100% !important;
        height: auto !important;
        min-height: 25px;
        overflow: visible !important;
        white-space: normal !important;
        text-overflow: clip !important;
      }

      .helpBox .listBox .listItem span {
        margin-right: 0 !important;
      }

      .helpBox .listBox .listItem p {
        display: block !important;
        flex: 1 1 auto;
        min-width: 0;
        margin: 0;
        line-height: 1.45;
        white-space: normal !important;
        word-break: break-word;
      }

      .helpBox .listBox .listItem .type {
        flex: 0 0 auto;
        white-space: nowrap;
      }

      /* 右下角“切换旧版”：手机端隐藏 */
      .fixBar {
        display: none !important;
      }

      .fixBar .goNotice,
      .fixBar .toggleWorkbench {
        padding: 8px 6px !important;
        border-radius: 12px !important;
      }

      .fixBar .goNotice .icon,
      .fixBar .toggleWorkbench .icon {
        padding: 8px !important;
        margin-bottom: 2px !important;
      }

      .fixBar .goNotice,
      .fixBar .toggleWorkbench {
        font-size: 11px !important;
      }

      /* ---------- 旧版页面通用：卡片、表单、表格、分页 ---------- */
      .edu-page-warp .el-card {
        border-radius: 12px !important;
        box-shadow: 0 2px 12px rgba(20, 40, 80, 0.05) !important;
      }

      .edu-page-warp .el-card .el-card__body {
        padding: 14px 12px !important;
      }

      .edu-page-warp .el-card + .el-card {
        margin-top: 12px !important;
      }

      .edu-page-warp .edu-page-title {
        margin-bottom: 10px !important;
        font-size: 16px !important;
        line-height: 1.4 !important;
      }

      /* 成绩页等页面顶部的统计文字，避免从词中间断行 */
      .edu-page-warp .el-card__body > div > span {
        display: inline-block;
        margin: 0 10px 4px 0;
        white-space: nowrap;
      }

      /* 选课轮次说明卡片 */
      .elec-round-label {
        display: block !important;
        margin-bottom: 12px !important;
        padding: 14px 12px !important;
        border-radius: 12px !important;
        box-sizing: border-box;
      }

      .elec-round-label .el-col-20,
      .elec-round-label .el-col-4 {
        float: none !important;
        width: 100% !important;
        max-width: 100% !important;
      }

      .elec-round-label .el-col-4 .el-button {
        width: 100%;
        margin-top: 12px !important;
      }

      .elec-round-label .body {
        margin-top: 14px !important;
      }

      .elec-round-label .subheading {
        font-size: 13px !important;
        line-height: 1.6 !important;
        word-break: break-word;
      }

      .edu-page-warp .el-form .el-form-item {
        margin-bottom: 10px !important;
      }

      .edu-page-warp .el-form-item__label {
        display: block !important;
        float: none !important;
        width: auto !important;
        height: auto !important;
        min-height: 0 !important;
        padding: 0 0 4px !important;
        overflow: visible !important;
        font-size: 13px !important;
        line-height: 1.4 !important;
        text-align: left !important;
        text-overflow: clip !important;
        white-space: normal !important;
      }

      .edu-page-warp .el-form-item__content {
        height: auto !important;
        min-height: 0 !important;
        margin-left: 0 !important;
        line-height: 1.4 !important;
      }

      .edu-page-warp .el-form-item__content .el-input,
      .edu-page-warp .el-form-item__content .el-select,
      .edu-page-warp .el-form-item__content .el-cascader,
      .edu-page-warp .el-form-item__content .el-date-editor,
      .edu-page-warp .el-form-item__content .el-input-number {
        max-width: 100% !important;
      }

      .edu-page-warp .el-form-item__content .el-input__inner,
      .edu-page-warp .el-form-item__content .el-textarea__inner {
        max-width: 100% !important;
      }

      /* 栅格在手机上改为单列；el-col-0 仍保持隐藏 */
      .edu-page-warp .el-row > .el-col:not(.el-col-0),
      .edu-page-warp .el-row > [class*="el-col-"]:not(.el-col-0) {
        float: none !important;
        flex: 0 0 100% !important;
        width: 100% !important;
        max-width: 100% !important;
      }

      .edu-page-warp .el-form--inline .el-form-item {
        display: block !important;
        margin-right: 0 !important;
      }

      .edu-page-warp .el-form--inline .el-form-item__content {
        display: block !important;
      }

      .edu-page-warp .el-input-group,
      .edu-page-warp .el-date-editor--daterange,
      .edu-page-warp .el-date-editor--datetimerange {
        width: 100% !important;
      }

      /* 表格：保持 Element 的横向滚动，只压缩字号和内边距 */
      .edu-page-warp .el-table {
        width: 100% !important;
        max-width: 100% !important;
        font-size: 12px !important;
      }

      .edu-page-warp .el-table__body-wrapper {
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch;
      }

      .edu-page-warp .el-table .cell {
        padding: 0 6px !important;
        line-height: 1.5 !important;
      }

      .edu-page-warp .el-table th,
      .edu-page-warp .el-table td {
        padding: 6px 0 !important;
      }

      .edu-page-warp .el-table__empty-text {
        font-size: 13px;
      }

      .edu-page-warp .edu-pagination {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 8px;
        margin-top: 12px !important;
        line-height: 1.5 !important;
      }

      .edu-page-warp .edu-pagination .el-pagination {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        padding: 0 !important;
        white-space: normal !important;
      }

      .edu-page-warp .el-pagination .el-pager li,
      .edu-page-warp .el-pagination button {
        min-width: 28px !important;
        height: 28px !important;
        line-height: 28px !important;
        font-size: 12px !important;
      }

      /* 筛选区：标题与按钮换行 */
      .conditionFilter .condition-title {
        font-size: 16px !important;
      }

      .conditionFilter .block-btn {
        flex-wrap: wrap;
        justify-content: flex-end !important;
        padding-right: 0 !important;
      }

      .conditionFilter .refreshStyle {
        top: 0 !important;
        right: 4px !important;
      }

      /* 学生基本信息页的头部卡片 */
      .stu-base-header .rowBase.rowView {
        flex-wrap: wrap !important;
        gap: 10px;
        padding: 14px !important;
      }

      .stu-base-header .rowBase.rowView .viewContent:nth-child(2) {
        order: -1;
        flex: 1 1 100% !important;
        padding: 0 !important;
      }

      .stu-base-header .rowBase.rowView .viewContent ul {
        display: block !important;
        overflow: visible !important;
      }

      .stu-base-header .rowBase.rowView .viewContent ul li {
        width: 100% !important;
        margin-bottom: 4px;
      }

      .stu-base-header .rowBase.rowView .viewContent ul li .fieldName {
        flex: 0 0 86px;
        width: 86px !important;
        text-align: left !important;
      }

      .stu-base-header .rowBase.rowView .viewContent ul li .textHidden,
      .base-info-new-container .textHidden {
        overflow: visible !important;
        white-space: normal !important;
        text-overflow: clip !important;
        word-break: break-word;
      }

      .base-info-new-container .stuInfoBox .panne .rowBox {
        padding: 8px !important;
      }

      .base-info-new-container .stuInfoBox .panne .rowBase {
        padding: 14px !important;
      }

      .base-info-new-container .stuInfoBox .panne .save {
        position: absolute !important;
        top: 8px;
        right: 8px;
        float: none !important;
      }

      .base-info-new-container .stuInfoBox .panne {
        position: relative;
      }

      /* 课表：保持表格可横向滚动 */
      .edu-page-warp .classTimeTable {
        min-width: 0 !important;
      }

      /* ---------- 通知公告列表：手机端卡片式，标题完整显示 ---------- */
      .edu-page-warp .el-table:has(td .spanClass) {
        max-height: none !important;
        height: auto !important;
        overflow: visible !important;
        border: 0 !important;
        background: transparent !important;
      }

      .edu-page-warp .el-table:has(td .spanClass)::before {
        display: none !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__header-wrapper {
        display: none !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__body-wrapper {
        max-height: none !important;
        height: auto !important;
        overflow: visible !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__body {
        display: block !important;
        width: 100% !important;
        table-layout: auto !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__body colgroup {
        display: none !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__body tbody {
        display: block !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row {
        display: flex !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        width: 100% !important;
        margin: 0 !important;
        padding: 11px 0 !important;
        border-bottom: 1px solid #eef1f5 !important;
        background: transparent !important;
        box-sizing: border-box;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row:last-child {
        border-bottom: 0 !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row:hover > td {
        background: transparent !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td {
        display: block !important;
        width: auto !important;
        max-width: none !important;
        padding: 0 !important;
        border: 0 !important;
        background: transparent !important;
        line-height: 1.5 !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td .cell {
        width: auto !important;
        max-width: none !important;
        padding: 0 !important;
        overflow: visible !important;
        font-size: inherit !important;
        line-height: 1.5 !important;
        text-overflow: clip !important;
        white-space: normal !important;
        word-break: break-word !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td:nth-child(1) {
        flex: 1 1 100% !important;
        order: 1;
        margin-bottom: 4px;
        font-size: 14px !important;
        font-weight: 500;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td:nth-child(1) .spanClass {
        display: block !important;
        color: #2f6fdb !important;
        line-height: 1.55 !important;
        white-space: normal !important;
        word-break: break-word !important;
        cursor: pointer;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td:nth-child(2) {
        display: flex !important;
        flex: 0 0 auto !important;
        align-items: center !important;
        order: 2;
        color: #8a94a3 !important;
        font-size: 12px !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td:nth-child(2)::before {
        content: "发布日期：";
        color: #a0a8b3;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td:nth-child(2) .cell {
        display: inline !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__row > td:nth-child(3) {
        display: none !important;
      }

      .edu-page-warp .el-table:has(td .spanClass) .el-table__empty-block {
        width: 100% !important;
      }

      /* ---------- 弹窗 / 消息框 / 选择面板 ---------- */
      .el-dialog__wrapper {
        overflow-x: hidden !important;
      }

      .el-dialog__wrapper .el-dialog,
      .el-dialog__wrapper.edu-dialog_wrapper .el-dialog,
      .el-dialog__wrapper.edu-dialog_wrapper.large .el-dialog {
        width: calc(100vw - 20px) !important;
        min-width: 0 !important;
        max-width: calc(100vw - 20px) !important;
        margin: 8vh auto 0 !important;
        border-radius: 12px !important;
      }

      /* edu-dialog 原本用 top:50% + translate(-50%,-50%) 垂直居中；
         长内容会超过屏幕高度，把顶部裁掉。手机端改为从上方开始排布，并限制弹窗高度。 */
      .el-dialog__wrapper.edu-dialog_wrapper .el-dialog,
      .el-dialog__wrapper.systemDialog .el-dialog {
        position: relative !important;
        top: auto !important;
        left: auto !important;
        display: flex !important;
        flex-direction: column !important;
        max-height: 86vh !important;
        margin: 8vh auto 0 !important;
        transform: none !important;
      }

      .el-dialog__wrapper.edu-dialog_wrapper .el-dialog .el-dialog__body,
      .el-dialog__wrapper.systemDialog .el-dialog .el-dialog__body {
        flex: 1 1 auto !important;
        height: auto !important;
        max-height: calc(86vh - 120px) !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch;
      }

      .el-dialog__wrapper.edu-message-box .el-dialog,
      .el-message-box.el-dialog__wrapper .el-dialog {
        width: calc(100vw - 32px) !important;
        max-width: 360px !important;
      }

      .el-dialog__wrapper .el-dialog .el-dialog__header {
        padding: 16px 16px 8px !important;
      }

      .el-dialog__wrapper .el-dialog .el-dialog__headerbtn {
        top: 10px !important;
        right: 10px !important;
        width: 32px;
        height: 32px;
      }

      .el-dialog__wrapper .el-dialog .el-dialog__body {
        height: auto !important;
        max-height: 66vh !important;
        padding: 12px 16px 16px !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch;
      }

      .el-dialog__wrapper .el-dialog .el-dialog__footer {
        height: auto !important;
        padding: 10px 16px 16px !important;
      }

      .el-dialog__wrapper .el-dialog .el-dialog__title {
        font-size: 16px !important;
      }

      .el-message-box {
        width: calc(100vw - 32px) !important;
        max-width: 360px !important;
      }

      .el-message {
        min-width: 0 !important;
        width: calc(100vw - 24px);
        max-width: 360px;
      }

      .el-picker-panel {
        max-width: calc(100vw - 12px) !important;
      }

      .el-select-dropdown,
      .el-dropdown-menu {
        max-width: calc(100vw - 16px) !important;
      }

      .el-drawer {
        width: 86vw !important;
      }

      .el-message-box__wrapper .el-message-box {
        width: calc(100vw - 32px) !important;
      }

      /* 系统弹窗内自定义标题栏 */
      .systemDialog .el-dialog .el-dialog__body {
        max-height: 64vh !important;
        height: auto !important;
        padding: 12px 14px 10px !important;
      }

      .systemDialog .el-dialog .el-dialog__footer {
        height: auto !important;
        padding: 10px 14px 14px !important;
      }

      .systemDialog .el-dialog .el-dialog__header {
        padding: 16px 14px 8px !important;
      }

      /* 登录页（/locallogin） */
      .edu-login-warp {
        min-height: 100vh;
        background-position: center !important;
        background-size: cover !important;
        overflow-y: auto;
      }

      .edu-login-warp .login-form {
        position: relative !important;
        top: auto !important;
        left: auto !important;
        width: calc(100% - 32px) !important;
        max-width: 400px !important;
        height: auto !important;
        margin: 0 auto !important;
        padding: 24px 20px !important;
        transform: translateY(10vh);
        box-sizing: border-box;
      }

      .edu-login-warp .login-form .form-logo {
        width: 200px !important;
        height: 88px !important;
        margin: 8px auto 28px !important;
        background-position: center !important;
        background-repeat: no-repeat !important;
        background-size: contain !important;
      }

      .edu-login-warp .login-form .login-btn {
        height: 44px !important;
      }

      /* ---------- 快捷访问“编辑”弹窗：手机端四列卡片布局 ---------- */
        [data-v-1a4a033b] .header-title {
          display: block !important;
          padding-right: 28px;
        }

        [data-v-1a4a033b] .header-title > div {
          display: none !important;
        }

        [data-v-1a4a033b] .spanClass {
          display: block;
          font-size: 15px !important;
          line-height: 1.45 !important;
          font-weight: 600;
        }

        [data-v-1a4a033b] .lengClass {
          font-size: 16px !important;
        }

        [data-v-1a4a033b] .rowclass {
          margin-bottom: 12px !important;
        }

        [data-v-1a4a033b] .titlebg {
          height: 34px !important;
          line-height: 34px !important;
          margin-bottom: 8px !important;
          padding-left: 10px !important;
          border-radius: 8px !important;
        }

        [data-v-1a4a033b] .titlebg span {
          margin-left: 8px !important;
          font-size: 14px !important;
        }

        [data-v-1a4a033b] .groupClass {
          display: flex !important;
          flex-wrap: wrap !important;
          justify-content: flex-start !important;
          gap: 8px !important;
        }

        [data-v-1a4a033b] .itemClass {
          position: relative !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: flex-start !important;
          width: calc(25% - 6px) !important;
          height: 112px !important;
          min-height: 112px !important;
          margin: 0 !important;
          padding: 8px 2px 0 !important;
          border: 1px solid #eef1f5 !important;
          border-radius: 10px !important;
          box-sizing: border-box !important;
          background: #fff !important;
          overflow: hidden !important;
        }

        [data-v-1a4a033b] .itemClass.noneClass {
          display: none !important;
        }

        [data-v-1a4a033b] .itemClass:has(.checkboxClass.is-checked) {
          border-color: #9fc0f5 !important;
          background: #f3f8ff !important;
        }

        [data-v-1a4a033b] .itemClass .imgclass {
          width: 56px !important;
          height: 56px !important;
          border-radius: 8px !important;
          object-fit: contain !important;
        }

        [data-v-1a4a033b] .itemClass .bgClass {
          display: none !important;
        }

        [data-v-1a4a033b] .itemClass .checkboxClass {
          position: absolute !important;
          inset: 0 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: flex-end !important;
          width: 100% !important;
          height: 100% !important;
          margin: 0 !important;
          padding: 64px 4px 6px !important;
          line-height: 1.3 !important;
          box-sizing: border-box !important;
          white-space: normal !important;
        }

        [data-v-1a4a033b] .itemClass .checkboxClass .el-checkbox__input {
          position: absolute !important;
          top: 5px !important;
          right: 5px !important;
          left: auto !important;
          line-height: 1 !important;
        }

        [data-v-1a4a033b] .itemClass .checkboxClass .el-checkbox__inner {
          width: 16px !important;
          height: 16px !important;
          border-radius: 4px !important;
        }

        [data-v-1a4a033b] .itemClass .checkboxClass .el-checkbox__inner::after {
          left: 5px !important;
          top: 2px !important;
        }

        [data-v-1a4a033b] .itemClass .checkboxClass .el-checkbox__label {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          padding-left: 0 !important;
          font-size: 12px !important;
          line-height: 1.35 !important;
          text-align: center !important;
          white-space: normal !important;
          overflow: visible !important;
          text-overflow: clip !important;
          word-break: break-word !important;
          color: #2b3b4e !important;
        }

        [data-v-1a4a033b] .itemClass .checkboxClass.is-checked .el-checkbox__label {
          color: #2f6fdb !important;
          font-weight: 500;
        }

        [data-v-1a4a033b] .itemClass .checkboxClass.is-disabled .el-checkbox__label {
          color: #9aa3ad !important;
        }

        [data-v-1a4a033b].el-footer.footerClass {
          position: sticky !important;
          top: auto !important;
          right: auto !important;
          bottom: 0 !important;
          left: auto !important;
          z-index: 6;
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          width: 100%;
          height: auto !important;
          margin-top: 6px;
          padding: 10px 12px;
          background: #fff;
          border-top: 1px solid #eef1f5;
          box-sizing: border-box;
        }


      /* ---------- 没有图标的快捷功能使用默认图标 ---------- */
      .benchPage .blockContent .shortcut .itemClass .imgclass:not([src]),
      .benchPage .blockContent .shortcut .itemClass .imgclass[src=""],
      .benchPage .blockContent .shortcut .itemClass .imgclass.tj-default-icon,
      [data-v-1a4a033b] .itemClass .imgclass:not([src]),
      [data-v-1a4a033b] .itemClass .imgclass[src=""],
      [data-v-1a4a033b] .itemClass .imgclass.tj-default-icon {
        background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2064%2064%27%3E%3Crect%20width%3D%2764%27%20height%3D%2764%27%20rx%3D%2714%27%20fill%3D%27%23eaf2ff%27%2F%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%235b7fc7%27%20stroke-width%3D%273.5%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%2716%27%20y%3D%2716%27%20width%3D%2712%27%20height%3D%2712%27%20rx%3D%272%27%2F%3E%3Crect%20x%3D%2736%27%20y%3D%2716%27%20width%3D%2712%27%20height%3D%2712%27%20rx%3D%272%27%2F%3E%3Crect%20x%3D%2716%27%20y%3D%2736%27%20width%3D%2712%27%20height%3D%2712%27%20rx%3D%272%27%2F%3E%3Crect%20x%3D%2736%27%20y%3D%2736%27%20width%3D%2712%27%20height%3D%2712%27%20rx%3D%272%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E") !important;
        background-repeat: no-repeat !important;
        background-position: center !important;
        background-size: 72% 72% !important;
        background-color: #eef4ff !important;
      }


      /* ---------- 全屏 Loading 只显示在顶部 Logo 区域，不拦截页面滚动 ---------- */
      .el-loading-mask.is-fullscreen.self-loading {
        position: fixed !important;
        top: 8px !important;
        right: auto !important;
        bottom: auto !important;
        left: 50% !important;
        width: 114px !important;
        height: 36px !important;
        margin: 0 !important;
        border-radius: 8px !important;
        background: rgba(255, 255, 255, 0.94) !important;
        box-shadow: 0 1px 6px rgba(20, 40, 80, 0.08);
        transform: translateX(-50%) !important;
        z-index: 4000 !important;
        pointer-events: none !important;
      }

      .el-loading-mask.is-fullscreen.self-loading .el-loading-spinner {
        position: static !important;
        top: auto !important;
        width: 100% !important;
        margin: 0 !important;
        line-height: 1 !important;
        text-align: center !important;
        pointer-events: none !important;
      }

      .el-loading-mask.is-fullscreen.self-loading .el-loading-spinner .el-icon-loading {
        font-size: 22px !important;
        color: #3a7fe8 !important;
      }

      .el-loading-mask.is-fullscreen.self-loading .el-loading-spinner .el-loading-text {
        display: none !important;
      }


      /* ---------- 学生课表：横向滚动并完整显示课程文字 ---------- */
        .edu-page-warp .el-card__body div:has(> .classTimeTable) {
          width: 100% !important;
          overflow-x: auto !important;
          overflow-y: hidden !important;
          -webkit-overflow-scrolling: touch;
          padding-bottom: 4px;
          box-sizing: border-box;
        }

        .edu-page-warp .classTimeTable {
          width: 780px !important;
          min-width: 780px !important;
          table-layout: fixed !important;
        }

        .edu-page-warp .classTimeTable th:first-child,
        .edu-page-warp .classTimeTable td.weekHeader {
          width: 56px !important;
          min-width: 56px !important;
          max-width: 56px !important;
          padding: 2px !important;
          font-size: 11px !important;
          white-space: normal !important;
        }

        .edu-page-warp .classTimeTable th:not(:first-child) {
          width: 103.4px !important;
        }

        .edu-page-warp .classTimeTable .el-popover__reference {
          height: auto !important;
          min-height: 52px !important;
        }

        .edu-page-warp .classTimeTable .el-popover__reference > div {
          overflow: visible !important;
          padding: 4px 5px !important;
          font-size: 11px !important;
          line-height: 1.35 !important;
          white-space: normal !important;
          word-break: break-word !important;
          text-align: left !important;
          box-sizing: border-box;
        }


      /* ---------- 校历：整张图片缩放到屏幕宽度内，避免右侧被裁掉 ---------- */
      .school-calendar {
        width: 100% !important;
        max-width: 100% !important;
        padding: 0 10px !important;
        box-sizing: border-box !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        -webkit-overflow-scrolling: touch;
        text-align: left !important;
      }

      .school-calendar img {
        display: block !important;
        width: auto !important;
        max-width: none !important;
        height: auto !important;
        margin: 10px 0 !important;
      }


      /* ---------- 右上角消息面板：通知标题完整换行显示 ---------- */
      .edu-msgContent .edu-msgBox ul .edu-msg-item .item-text {
        height: auto !important;
        overflow: visible !important;
      }

      .edu-msgContent .edu-msgBox ul .edu-msg-item .item-text .item-title {
        height: auto !important;
        overflow: visible !important;
        text-overflow: clip !important;
        white-space: normal !important;
        line-height: 1.45 !important;
        word-break: break-word !important;
      }


      /* ---------- 左上角菜单按钮改为四宫格图标 ---------- */
      .edu-header .show-menus-btn {
        width: 20px !important;
        height: 20px !important;
        background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2020%2020%27%3E%3Cg%20fill%3D%27%233a7fe8%27%3E%3Crect%20x%3D%272%27%20y%3D%272%27%20width%3D%277%27%20height%3D%277%27%20rx%3D%271.6%27%2F%3E%3Crect%20x%3D%2711%27%20y%3D%272%27%20width%3D%277%27%20height%3D%277%27%20rx%3D%271.6%27%2F%3E%3Crect%20x%3D%272%27%20y%3D%2711%27%20width%3D%277%27%20height%3D%277%27%20rx%3D%271.6%27%2F%3E%3Crect%20x%3D%2711%27%20y%3D%2711%27%20width%3D%277%27%20height%3D%277%27%20rx%3D%271.6%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E") !important;
        background-repeat: no-repeat !important;
        background-position: center !important;
        background-size: 18px 18px !important;
      }


      /* ---------- 隐藏所有“全屏”按钮 ---------- */
      .tj-hide-fullscreen {
        display: none !important;
      }


      /* ---------- 消息面板底部按钮：等宽并排 ---------- */
      .edu-msgContent .edu-msgBox .edu-msg-clean {
        display: flex !important;
        align-items: center;
        justify-content: center;
        gap: 8px;
        left: 50% !important;
        bottom: 16px !important;
        width: calc(100% - 32px) !important;
        transform: translateX(-50%);
      }

      .edu-msgContent .edu-msgBox .edu-msg-clean .el-button {
        flex: 1 1 0 !important;
        width: auto !important;
        min-width: 0 !important;
        height: 32px !important;
        margin: 0 !important;
        padding: 0 8px !important;
        line-height: 32px !important;
        font-size: 13px !important;
      }

      /* ---------- 消息详情弹窗标题：占满宽度，不再被隐藏的全屏按钮占位 ---------- */
      .el-dialog__wrapper .el-dialog__header div[style*="space-between"] > div:first-child {
        width: 100% !important;
        padding-right: 34px !important;
        box-sizing: border-box;
      }

      .el-dialog__wrapper .el-dialog__header div[style*="space-between"] > div:last-child {
        display: none !important;
      }


      /* ---------- 通知详情：全屏显示、左侧返回箭头、去掉铃铛和确定按钮 ---------- */
      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog {
        width: 100vw !important;
        max-width: 100vw !important;
        height: 100vh !important;
        max-height: 100vh !important;
        margin: 0 !important;
        border-radius: 0 !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__header {
        flex: 0 0 auto;
        padding: 14px 16px 10px !important;
        border-bottom: 1px solid #eef1f5;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__header div[style*="space-between"] > div:first-child {
        width: 100% !important;
        padding: 0 16px 0 38px !important;
        box-sizing: border-box;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__header div[style*="space-between"] > div:last-child {
        display: none !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .title-img {
        display: none !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__body {
        flex: 1 1 auto !important;
        height: auto !important;
        max-height: none !important;
        overflow-y: auto !important;
        padding: 88px 10px 16px !important;
        -webkit-overflow-scrolling: touch;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .edu-dialog_body {
        padding: 0 !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info {
        padding: 0 !important;
        margin: 0 !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content {
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      /* 正文行距加大，并强制长行自动换行 */
      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content {
        line-height: 1.8 !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content .ace-line,
      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content .ace-line div,
      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content .ace-line span {
        line-height: 1.8 !important;
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
        max-width: 100% !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content table {
        width: 100% !important;
        max-width: 100% !important;
        table-layout: fixed !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content table td,
      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content table th {
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content img,
      .el-dialog__wrapper.systemDialog[data-v-96903b94] .info-content video {
        max-width: 100% !important;
        height: auto !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__footer {
        display: none !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__headerbtn {
        top: 10px !important;
        left: 8px !important;
        right: auto !important;
        width: 36px !important;
        height: 36px !important;
        padding: 0 !important;
        z-index: 5;
        border-radius: 50%;
        background: transparent !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__headerbtn .el-dialog__close {
        display: none !important;
      }

      .el-dialog__wrapper.systemDialog[data-v-96903b94] .el-dialog__headerbtn::before {
        content: "‹";
        display: block;
        color: #606266;
        font-size: 32px;
        font-weight: 400;
        line-height: 32px;
        text-align: center;
      }


      /* ---------- 通知公告列表页的通知详情也使用新版全屏样式 ---------- */
      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog {
        width: 100vw !important;
        max-width: 100vw !important;
        height: 100vh !important;
        max-height: 100vh !important;
        margin: 0 !important;
        border-radius: 0 !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog__header {
        flex: 0 0 auto;
        position: relative;
        padding: 14px 16px 10px 46px !important;
        border-bottom: 1px solid #eef1f5;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog__header > span {
        display: block !important;
        width: 100% !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .title-img {
        display: none !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .title-span {
        display: inline-block !important;
        width: 100% !important;
        color: #2b3b4e !important;
        font-size: 16px !important;
        line-height: 1.45 !important;
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog__body {
        flex: 1 1 auto !important;
        height: auto !important;
        max-height: none !important;
        overflow-y: auto !important;
        padding: 88px 10px 16px !important;
        -webkit-overflow-scrolling: touch;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .edu-dialog_body {
        padding: 0 !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info {
        padding: 0 !important;
        margin: 0 !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content {
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        line-height: 1.8 !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content .ace-line,
      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content .ace-line div,
      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content .ace-line span {
        line-height: 1.8 !important;
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
        max-width: 100% !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content table {
        width: 100% !important;
        max-width: 100% !important;
        table-layout: fixed !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content table td,
      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content table th {
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content img,
      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .info-content video {
        max-width: 100% !important;
        height: auto !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog__footer {
        display: none !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog__headerbtn {
        top: 10px !important;
        left: 8px !important;
        right: auto !important;
        width: 36px !important;
        height: 36px !important;
        padding: 0 !important;
        z-index: 5;
        border-radius: 50%;
        background: transparent !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog__headerbtn .el-dialog__close {
        display: none !important;
      }

      .el-dialog__wrapper:has(.info-content):not([data-v-96903b94]) .el-dialog__headerbtn::before {
        content: "‹";
        display: block;
        color: #606266;
        font-size: 32px;
        font-weight: 400;
        line-height: 32px;
        text-align: center;
      }


      /* ---------- 通知正文统一字号：比发布日期大 1px ---------- */
      .el-dialog__wrapper:has(.info-content) .info-content,
      .el-dialog__wrapper:has(.info-content) .info-content * {
        font-size: 15px !important;
      }


      /* ---------- 通知详情标题栏：半透明毛玻璃 ---------- */
      .el-dialog__wrapper:has(.info-content) .el-dialog__header {
        position: absolute !important;
        top: 0 !important;
        right: 0 !important;
        left: 0 !important;
        z-index: 10;
        background: rgba(255, 255, 255, 0.72) !important;
        -webkit-backdrop-filter: blur(14px) saturate(1.4) !important;
        backdrop-filter: blur(14px) saturate(1.4) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.35) !important;
        box-shadow: 0 1px 0 rgba(15, 23, 42, 0.04);
      }



      /* ---------- 培养方案页面：减少左右留白，标签换行，整体页面滚动 ---------- */
      .el-card:has(.scrollBar) > .el-card__body {
        padding: 12px !important;
      }

      .el-card:has(.scrollBar) .scrollBar {
        max-height: none !important;
        overflow: visible !important;
      }

      .el-card:has(.scrollBar) .scrollBar > div {
        padding: 8px 4px !important;
      }

      .el-card:has(.scrollBar) .scrollBar h2 {
        margin: 10px 0 !important;
        font-size: 16px !important;
        line-height: 1.5 !important;
      }

      .el-card:has(.scrollBar) .scrollBar h3 {
        margin: 12px 0 8px !important;
      }

      .el-card:has(.scrollBar) .scrollBar p {
        margin: 8px 0 !important;
        line-height: 1.7 !important;
      }

      .el-card:has(.scrollBar) .el-tabs__nav-wrap {
        overflow: visible !important;
      }

      .el-card:has(.scrollBar) .el-tabs__nav {
        display: flex !important;
        flex-wrap: wrap !important;
        width: 100% !important;
        transform: none !important;
        white-space: normal !important;
      }

      .el-card:has(.scrollBar) .el-tabs__item {
        flex: 0 0 auto;
        height: 36px !important;
        padding: 0 8px !important;
        font-size: 13px !important;
        line-height: 36px !important;
      }

      .el-card:has(.scrollBar) .el-tabs__active-bar {
        display: none !important;
      }

      .el-card:has(.scrollBar) .el-tabs__item.is-active {
        border-bottom: 2px solid #409eff;
      }

      .el-card:has(.scrollBar) > .el-card__body > .el-row:first-of-type .el-col {
        float: none !important;
        width: 100% !important;
        max-width: 100% !important;
      }

      .el-card:has(.scrollBar) .el-form-item__content {
        margin-left: 80px !important;
      }

      .el-card:has(.scrollBar) .el-form-item .el-select {
        width: 100% !important;
      }

      /* 宽表格单独横向滚动，不再把列压成竖排文字 */
      .el-card:has(.scrollBar) .scrollBar *:has(> table:not(.el-table__header):not(.el-table__body)) {
        width: 100% !important;
        max-width: 100% !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch;
        box-sizing: border-box;
      }

      /* 图片保持原始宽度，由外层容器横向滑动 */
      .el-card:has(.scrollBar) .scrollBar *:has(> img) {
        width: 100% !important;
        max-width: 100% !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch;
        box-sizing: border-box;
      }

      .el-card:has(.scrollBar) .scrollBar img {
        max-width: none !important;
        height: auto !important;
      }

      .el-card:has(.scrollBar) .scrollBar table:not(.el-table__header):not(.el-table__body) {
        width: max-content !important;
        min-width: 900px !important;
        max-width: none !important;
        table-layout: auto !important;
      }

      /* Element UI 表格也整体加宽，由外层容器横向滚动 */
      .el-card:has(.scrollBar) .scrollBar div:has(> .el-table) {
        width: 100% !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch;
      }

      .el-card:has(.scrollBar) .scrollBar .el-table {
        width: 1000px !important;
        min-width: 1000px !important;
        max-width: none !important;
      }

      .el-card:has(.scrollBar) .scrollBar .el-table__body-wrapper {
        overflow-x: hidden !important;
      }


      /* 手势拖拽菜单时隐藏首帧，避免菜单闪现 */
      html.tj-menu-preparing .edu-menus-box {
        opacity: 0 !important;
      }


      /* ---------- 主页四个入口文字加圆角按钮框 ---------- */
      .benchPage .blockContent .blockTitle .el-link {
        display: inline-flex !important;
        flex: 0 0 auto;
        align-items: center;
        justify-content: center;
        height: 28px;
        padding: 0 10px !important;
        border: 1px solid #cfe0ff;
        border-radius: 8px;
        background: #f5f9ff;
        box-sizing: border-box;
        font-size: 12px !important;
        line-height: 1 !important;
        white-space: nowrap;
        text-decoration: none !important;
      }

      .benchPage .blockContent .blockTitle .el-link:hover,
      .benchPage .blockContent .blockTitle .el-link:active {
        background: #e8f2ff;
        border-color: #a9c9ff;
      }

    }
`;

  function injectStyle() {
    if (document.getElementById('tj-mobile-all-in-one')) return true;
    const target = document.head || document.documentElement;
    if (!target) return false;
    const style = document.createElement('style');
    style.id = 'tj-mobile-all-in-one';
    style.textContent = MOBILE_CSS;
    target.appendChild(style);
    return true;
  }

  if (!injectStyle()) {
    const styleObserver = new MutationObserver(function () {
      if (injectStyle()) styleObserver.disconnect();
    });
    styleObserver.observe(document, { childList: true, subtree: true });
  }

  /* ================= 点击顶栏校徽返回首页 ================= */
  document.addEventListener(
    'click',
    function (event) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.edu-header-logo')) {
        try {
          // 防止系统按上次打开的标签页（如“迎新”）跳回去
          localStorage.setItem('setActiveIndex', '/workbench');
        } catch (e) {}
        window.location.href = 'https://1.tongji.edu.cn/workbench';
      }
    },
    true
  );

  /* ================= 多标签栏：默认隐藏，点“标签”按钮展开/收起 ================= */
  function ensureTabToggle() {
    if (document.getElementById('tj-tab-toggle')) return;

    const headerLeft = document.querySelector('.edu-header .edu-header-left');
    if (!headerLeft) return;

    const btn = document.createElement('button');
    btn.id = 'tj-tab-toggle';
    btn.type = 'button';
    btn.className = 'tj-tab-toggle';
    btn.textContent = '标签页';
    btn.style.display = 'none';
    btn.setAttribute('aria-label', '展开标签栏');
    btn.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', function (event) {
      event.stopPropagation();
      const open = document.documentElement.classList.toggle('tj-tabs-open');
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '收起标签栏' : '展开标签栏');
      requestAnimationFrame(updateTabBarOffset);
    });

    headerLeft.appendChild(btn);
  }

  /* ================= 没有图标的快捷功能使用默认图标 ================= */
  function ensureShortcutIcons() {
    document.querySelectorAll('.imgclass').forEach(function (img) {
      if (!img.getAttribute('src')) {
        img.classList.add('tj-default-icon');
        return;
      }
      if (img.dataset.tjIconBound) return;
      img.dataset.tjIconBound = '1';
      img.addEventListener(
        'error',
        function () {
          img.classList.add('tj-default-icon');
          img.removeAttribute('src');
        },
        { once: true }
      );
    });
  }

  /* ================= 课表：同一节次的课程块等高 ================= */
  let lastTimetableSignature = '';

  function equalizeTimetableHeights() {
    const table = document.querySelector('.classTimeTable');
    if (!table) return;
    const blocks = Array.from(table.querySelectorAll('.el-popover__reference'));
    if (!blocks.length) return;

    const signature =
      window.innerWidth +
      '|' +
      blocks.length +
      '|' +
      blocks
        .map(function (b) {
          return b.textContent.replace(/\s+/g, '').length;
        })
        .join(',');

    if (signature === lastTimetableSignature) return;
    lastTimetableSignature = signature;

    // 先恢复自然高度，量出每个课程块本身需要多高
    blocks.forEach(function (b) {
      b.style.removeProperty('height');
    });

    const rows = Array.from(table.rows);
    const groups = new Map();

    blocks.forEach(function (b) {
      const td = b.closest('td');
      if (!td) return;
      const tr = td.parentElement;
      const start = rows.indexOf(tr);
      const span = td.rowSpan || 1;
      const key = start + ':' + span;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(b);
    });

    groups.forEach(function (list) {
      let max = 0;
      list.forEach(function (b) {
        const h = Math.ceil(b.getBoundingClientRect().height);
        if (h > max) max = h;
      });
      list.forEach(function (b) {
        b.style.setProperty('height', max + 'px', 'important');
      });
    });
  }

  window.addEventListener('resize', function () {
    lastTimetableSignature = '';
    equalizeTimetableHeights();
    updateNoticeHeaderOffset();
    updateTabBarOffset();
  });

  /* ================= 表格多选列移到最后一列 ================= */
  function moveSelectionColumnsToEnd() {
    document.querySelectorAll('.el-table').forEach(function (table) {
      const header = table.querySelector('.el-table__header');
      if (!header) return;
      const headerRow = header.querySelector('thead tr');
      if (!headerRow) return;

      const selTh = headerRow.querySelector('th.el-table-column--selection');
      if (!selTh) return;

      const match = selTh.className.match(/el-table_\d+_column_\d+/);
      const colName = match ? match[0] : '';

      // 表头单元格移到 gutter 之前（没有 gutter 就移到末尾）
      const gutterTh = headerRow.querySelector('th.gutter');
      if (selTh.nextElementSibling !== (gutterTh || null)) {
        headerRow.insertBefore(selTh, gutterTh || null);
      }

      // 表头 colgroup：把多选列对应的 col 也移到 gutter 之前
      const hCols = header.querySelector('colgroup');
      if (hCols && colName) {
        const selCol = hCols.querySelector('col[name="' + colName + '"]');
        if (selCol) {
          const gutterCol = hCols.querySelector('col[name="gutter"]');
          if (selCol.nextElementSibling !== (gutterCol || null)) {
            hCols.insertBefore(selCol, gutterCol || null);
          }
        }
      }

      // 表体 colgroup 和每一行
      const body = table.querySelector('.el-table__body');
      if (body) {
        const bCols = body.querySelector('colgroup');
        if (bCols && colName) {
          const selBCol = bCols.querySelector('col[name="' + colName + '"]');
          if (selBCol && selBCol.nextElementSibling) {
            bCols.appendChild(selBCol);
          }
        }
        body.querySelectorAll('tbody tr').forEach(function (row) {
          const selTd = row.querySelector('td.el-table-column--selection');
          if (selTd && selTd.nextElementSibling) {
            row.appendChild(selTd);
          }
        });
      }
    });
  }

  /* ================= 顶部菜单：一级图标 + 默认展开二级菜单 ================= */
  const MENU_ICONS = {
    '消息通知': '📢',
    '资源管理': '🗂️',
    '我的学籍': '🎓',
    '启迪-领域/主修专业确认': '🧭',
    '主修专业确认': '✅',
    '我的培养': '📚',
    '我的选课': '📝',
    '我的考试': '🧪',
    '我的成绩': '🏆',
    '迎新': '🎉',
    '我的导师': '👨‍🏫',
    '我的语言强化班': '🌐',
    '教学大纲': '📖',
    '我的实习': '🧑‍💻',
    '竞赛及考试': '🏅',
    '创新创业': '💡',
    '对外交流': '✈️',
    '毕业设计': '🎯',
    '进阶式(微辅修)': '📈',
    '社会实践课': '🤝',
    '外部系统': '🔗'
  };

  function decorateTopMenu() {
    const box = document.querySelector('.edu-menus-box');
    if (!box) return;

    box
      .querySelectorAll('.el-cascader-menu:first-child .el-cascader-node')
      .forEach(function (node) {
        if (node.querySelector('.tj-menu-icon')) return;
        const labelEl = node.querySelector('.el-cascader-node__label');
        const text = (labelEl ? labelEl.textContent : node.textContent).trim();
        let icon = '📌';
        Object.keys(MENU_ICONS).forEach(function (key) {
          if (text.indexOf(key) !== -1 && icon === '📌') icon = MENU_ICONS[key];
        });
        const span = document.createElement('span');
        span.className = 'tj-menu-icon';
        span.textContent = icon;
        node.insertBefore(span, node.firstChild);
      });
  }

  const OTHER_MENU_KEYS = [
    '主修专业确认',
    '启迪-领域/主修专业确认',
    '迎新',
    '我的语言强化班',
    '对外交流'
  ];

  function arrangeTopMenu() {
    const list = document.querySelector(
      '.edu-menus-box .el-cascader-menu:first-child .el-cascader-menu__list'
    );
    if (!list) return;

    const nodes = Array.from(
      list.querySelectorAll(':scope > li.el-cascader-node')
    );
    if (!nodes.length) return;

    function labelOf(node) {
      const labelEl = node.querySelector('.el-cascader-node__label');
      return (labelEl ? labelEl.textContent : node.textContent).trim();
    }

    function isOther(node) {
      const text = labelOf(node);
      return OTHER_MENU_KEYS.some(function (key) {
        return text.indexOf(key) !== -1;
      });
    }

    const mainNodes = nodes.filter(function (node) {
      return !isOther(node);
    });
    const otherNodes = nodes.filter(isOther);

    mainNodes.forEach(function (node) {
      node.classList.remove('tj-menu-other-item');
    });
    otherNodes.forEach(function (node) {
      node.classList.add('tj-menu-other-item');
    });

    let title = list.querySelector(':scope > .tj-menu-other-title');
    if (!title) {
      title = document.createElement('li');
      title.className = 'tj-menu-other-title';
      title.textContent = '其它';
    }

    const desired = mainNodes.concat([title], otherNodes);
    const current = Array.from(list.children).filter(function (el) {
      return (
        el.classList.contains('tj-menu-other-title') ||
        (el.matches && el.matches('li.el-cascader-node'))
      );
    });

    const same =
      current.length === desired.length &&
      current.every(function (el, index) {
        return el === desired[index];
      });

    if (!same) {
      desired.forEach(function (el) {
        list.appendChild(el);
      });
    }
  }

  let popupLevel = 2;

  function getPopupColumns(menusBox) {
    return Array.from(
      menusBox.querySelectorAll('.el-cascader-panel > .el-cascader-menu')
    ).slice(1);
  }

  function closeMenuPopup() {
    const box = document.querySelector('.edu-menus-box');
    if (!box) return;
    const menusBox = box.querySelector('.menus-box');
    if (!menusBox) return;

    menusBox.classList.remove('tj-menu-popup-open');
    getPopupColumns(menusBox).forEach(function (col) {
      col.classList.remove('tj-menu-active-col');
    });
    popupLevel = 2;
  }

  function showPopupLevel(level) {
    const box = document.querySelector('.edu-menus-box');
    if (!box) return;
    const menusBox = box.querySelector('.menus-box');
    if (!menusBox) return;

    const columns = getPopupColumns(menusBox);
    if (!columns.length) return;

    popupLevel = Math.min(Math.max(level, 2), columns.length + 1);
    const target = columns[popupLevel - 2];
    if (!target) return;

    columns.forEach(function (col) {
      col.classList.remove('tj-menu-active-col');
    });
    target.classList.add('tj-menu-active-col');
    ensureMenuPopup();
    menusBox.classList.add('tj-menu-popup-open');
  }

  function ensureMenuPopup() {
    const box = document.querySelector('.edu-menus-box');
    if (!box) return;
    const menusBox = box.querySelector('.menus-box');
    if (!menusBox) return;

    const columns = getPopupColumns(menusBox);
    if (!columns.length) return;

    columns.forEach(function (col) {
      if (!col.querySelector('.tj-menu-popup-close')) {
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'tj-menu-popup-close';
        closeBtn.setAttribute('aria-label', '关闭菜单');
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', function (event) {
          event.stopPropagation();
          closeMenuPopup();
        });
        col.appendChild(closeBtn);
      }

      if (!col.querySelector('.tj-menu-popup-back')) {
        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'tj-menu-popup-back';
        backBtn.setAttribute('aria-label', '返回上一级');
        backBtn.textContent = '‹';
        backBtn.addEventListener('click', function (event) {
          event.stopPropagation();
          if (popupLevel > 2) {
            showPopupLevel(popupLevel - 1);
          } else {
            closeMenuPopup();
          }
        });
        col.appendChild(backBtn);
      }
    });

    // 第二级标题取当前选中的一级分类
    const firstActive = menusBox.querySelector(
      '.el-cascader-menu:first-child .el-cascader-node.is-active, ' +
        '.el-cascader-menu:first-child .el-cascader-node.in-active-path'
    );
    if (
      firstActive &&
      columns[0] &&
      !columns[0].getAttribute('data-menu-title')
    ) {
      const labelEl = firstActive.querySelector('.el-cascader-node__label');
      const title = (labelEl ? labelEl.textContent : firstActive.textContent).trim();
      if (title) columns[0].setAttribute('data-menu-title', title);
    }
  }

  // 点击一级图标：弹出二级菜单
  document.addEventListener(
    'click',
    function (event) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const node = target.closest(
        '.edu-menus-box .el-cascader-menu:first-child .el-cascader-node'
      );
      if (!node) return;

      const labelEl = node.querySelector('.el-cascader-node__label');
      const title = (labelEl ? labelEl.textContent : node.textContent).trim();

      setTimeout(function () {
        const currentBox = document.querySelector('.edu-menus-box .menus-box');
        if (!currentBox) return;
        const second = currentBox.querySelector('.el-cascader-menu:nth-child(2)');
        if (!second) return;
        if (title) second.setAttribute('data-menu-title', title);
        popupLevel = 2;
        ensureMenuPopup();
        showPopupLevel(2);
      }, 0);
    },
    true
  );

  function closeTopMenu() {
    const box = document.querySelector('.edu-menus-box');
    if (!box) return;

    const closeBtn = box.querySelector('.menus-box .el-dialog__headerbtn');
    if (closeBtn) closeBtn.click();

    setTimeout(function () {
      if (!document.querySelector('.edu-menus-box')) return;
      const toggle = document.querySelector('.edu-header .show-menus-btn');
      if (toggle) toggle.click();
    }, 120);
  }

  // 点击弹窗内菜单项：如果有子菜单，继续进入下一级；如果是叶子节点，收起整个菜单
  document.addEventListener(
    'click',
    function (event) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const node = target.closest(
        '.edu-menus-box .el-cascader-menu:nth-child(n+2) .el-cascader-node'
      );
      if (!node) return;

      // 没有子菜单箭头的项就是最终页面，点击后无论路由是否变化都收起菜单
      if (!node.querySelector('.el-cascader-node__postfix')) {
        setTimeout(closeTopMenu, 100);
        return;
      }

      const labelEl = node.querySelector('.el-cascader-node__label');
      const title = (labelEl ? labelEl.textContent : node.textContent).trim();

      function tryShowDeeper(attempt) {
        const box = document.querySelector('.edu-menus-box');
        if (!box) return;
        const menusBox = box.querySelector('.menus-box');
        if (!menusBox) return;
        const columns = getPopupColumns(menusBox);
        if (!columns.length) return;

        const deepest = columns.length + 1;
        if (deepest > popupLevel) {
          const deepestCol = columns[columns.length - 1];
          if (title) deepestCol.setAttribute('data-menu-title', title);
          popupLevel = deepest;
          showPopupLevel(popupLevel);
          return;
        }

        // Element UI 的子菜单列可能异步插入，稍后再试几次
        if (attempt < 8 && node.isConnected) {
          setTimeout(function () {
            tryShowDeeper(attempt + 1);
          }, 60);
        }
      }

      setTimeout(function () {
        tryShowDeeper(0);
      }, 30);
    },
    true
  );

  /* ================= 手势：界面空白处右滑打开菜单，菜单空白处左滑关闭 ================= */
  function hasVisibleDialog() {
    return Array.from(document.querySelectorAll('.el-dialog__wrapper')).some(
      function (wrapper) {
        return getComputedStyle(wrapper).display !== 'none';
      }
    );
  }

  function setupSwipeGestures() {
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let startTarget = null;
    let tracking = false;
    let dragMode = null;
    let dragging = false;
    let dragMenu = null;
    let dragDx = 0;
    let openRequested = false;

    function getMenu() {
      return document.querySelector('.edu-menus-box');
    }

    function setMenuTransform(menu, value, animate) {
      if (!menu) return;
      menu.style.transition = animate ? 'transform 0.22s ease-out' : 'none';
      menu.style.transform = 'translateX(' + value + 'px)';
    }

    function clearMenuTransform(menu) {
      if (!menu) return;
      menu.style.transition = '';
      menu.style.transform = '';
    }

    function resetDrag() {
      dragging = false;
      dragMode = null;
      dragMenu = null;
      dragDx = 0;
      openRequested = false;
      document.documentElement.classList.remove('tj-menu-preparing');
    }

    function finishDrag(open) {
      const menu = getMenu() || dragMenu;
      const width = window.innerWidth;
      if (!menu) {
        resetDrag();
        return;
      }
      setMenuTransform(menu, open ? 0 : -width, true);
      const shouldClose = !open;
      setTimeout(function () {
        if (shouldClose) {
          closeTopMenu();
          clearMenuTransform(getMenu());
        } else {
          clearMenuTransform(getMenu());
        }
      }, 240);
      resetDrag();
    }

    function applyDrag() {
      const menu = getMenu();
      if (!menu) return false;
      dragMenu = menu;
      let value;
      if (dragMode === 'open') {
        value = Math.min(0, -window.innerWidth + Math.max(0, dragDx));
      } else {
        value = Math.min(0, dragDx);
      }
      setMenuTransform(menu, value, false);
      return true;
    }

    function startOpenDrag() {
      if (openRequested) return;
      openRequested = true;
      document.documentElement.classList.add('tj-menu-preparing');
      const btn = document.querySelector('.edu-header .show-menus-btn');
      if (btn) btn.click();
      const tick = function () {
        if (!dragging || dragMode !== 'open') return;
        if (applyDrag()) {
          document.documentElement.classList.remove('tj-menu-preparing');
        } else {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    }

    document.addEventListener(
      'touchstart',
      function (event) {
        if (event.touches.length !== 1) {
          tracking = false;
          resetDrag();
          return;
        }
        const touch = event.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
        startTime = Date.now();
        startTarget = event.target;
        tracking = true;
        dragMode = null;
        dragging = false;
        dragMenu = null;
        dragDx = 0;
        openRequested = false;

        if (!(startTarget instanceof Element)) return;

        const menu = getMenu();
        if (menu) {
          if (
            menu.contains(startTarget) &&
            !startTarget.closest(
              'button, a, input, textarea, select, .el-cascader-node, .tj-menu-other-title'
            )
          ) {
            dragMode = 'close';
          }
        } else if (
          startX <= 120 &&
          !hasVisibleDialog() &&
          !startTarget.closest(
            'input, textarea, select, button, a, .el-button, .el-select, .el-table, .scrollBar, .school-calendar, .tab-nav, .edu-msgBox, .el-tabs'
          )
        ) {
          dragMode = 'open';
        }
      },
      { passive: true }
    );

    document.addEventListener(
      'touchmove',
      function (event) {
        if (!tracking || !dragMode || !event.touches.length) return;
        const touch = event.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (!dragging) {
          if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy)) return;
          if (dragMode === 'open' && dx <= 0) return;
          if (dragMode === 'close' && dx >= 0) return;
          dragging = true;
          dragDx = dx;
          if (dragMode === 'open') {
            startOpenDrag();
          } else {
            applyDrag();
          }
        } else {
          dragDx = dx;
          if (dragMode === 'open') {
            if (openRequested) applyDrag();
          } else {
            applyDrag();
          }
        }

        if (event.cancelable) event.preventDefault();
      },
      { passive: false }
    );

    document.addEventListener(
      'touchcancel',
      function () {
        if (dragging) {
          finishDrag(dragMode === 'close');
        } else {
          resetDrag();
        }
        tracking = false;
      },
      { passive: true }
    );

    document.addEventListener(
      'touchend',
      function (event) {
        if (!tracking || !event.changedTouches.length) return;
        tracking = false;

        const touch = event.changedTouches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        const elapsed = Date.now() - startTime;

        if (dragging) {
          const threshold = Math.max(70, window.innerWidth * 0.25);
          if (dragMode === 'open') {
            finishDrag(dx >= threshold);
          } else {
            finishDrag(dx > -threshold);
          }
          return;
        }

        resetDrag();
        if (elapsed > 900 || Math.abs(dy) > 60 || Math.abs(dx) < 70) return;
        if (!(startTarget instanceof Element)) return;

        const menuBox = getMenu();

        if (menuBox) {
          if (dx > 0 || !menuBox.contains(startTarget)) return;
          if (
            startTarget.closest(
              'button, a, input, textarea, select, .el-cascader-node, .tj-menu-other-title'
            )
          ) {
            return;
          }
          finishDrag(false);
          return;
        }

        if (dx < 70 || startX > 120) return;
        if (hasVisibleDialog()) return;
        if (
          startTarget.closest(
            'input, textarea, select, button, a, .el-button, .el-select, .el-table, .scrollBar, .school-calendar, .tab-nav, .edu-msgBox, .el-tabs'
          )
        ) {
          return;
        }

        const btn = document.querySelector('.edu-header .show-menus-btn');
        if (btn) btn.click();
      },
      { passive: true }
    );
  }

  /* ================= 首页“通知公告-更多”直接进入消息中心 ================= */
  function setupNoticeMoreLink() {
    document.addEventListener(
      'click',
      function (event) {
        const target = event.target;
        if (!(target instanceof Element)) return;

        const link = target.closest(
          '.blockContent.noticeBox .blockTitle .el-link'
        );
        if (!link) return;
        if ((link.textContent || '').trim() !== '更多') return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        try {
          localStorage.setItem('setActiveIndex', '/MessageCenterNew');
          sessionStorage.setItem('tj_skip_auto_menu', '1');
        } catch (e) {}

        window.location.href = 'https://1.tongji.edu.cn/MessageCenterNew';
      },
      true
    );
  }

  /* ================= 打开网页时自动展开顶部菜单 ================= */
  let autoMenuOpened = false;
  let autoMenuClicked = false;
  let autoMenuAttempts = 0;

  function autoOpenTopMenu() {
    if (autoMenuOpened) return;
    try {
      if (sessionStorage.getItem('tj_skip_auto_menu') === '1') {
        sessionStorage.removeItem('tj_skip_auto_menu');
        autoMenuOpened = true;
        return;
      }
    } catch (e) {}
    if (document.querySelector('.edu-menus-box')) {
      autoMenuOpened = true;
      return;
    }
    if (autoMenuClicked || autoMenuAttempts >= 6) return;

    const btn = document.querySelector('.edu-header .show-menus-btn');
    if (!btn) return;

    autoMenuClicked = true;
    autoMenuAttempts++;
    btn.click();

    setTimeout(function () {
      if (document.querySelector('.edu-menus-box')) {
        autoMenuOpened = true;
      } else {
        autoMenuClicked = false;
        autoOpenTopMenu();
      }
    }, 150);
  }

  /* ================= 系统弹窗移到 body，避免被全屏遮罩盖住 ================= */
  function moveDialogsToBody() {
    document
      .querySelectorAll(
        '.edu-header .el-dialog__wrapper.systemDialog, .edu-header .el-dialog__wrapper.edu-dialog_wrapper'
      )
      .forEach(function (wrapper) {
        if (wrapper.parentElement !== document.body) {
          document.body.appendChild(wrapper);
        }
      });
  }

  /* ================= 隐藏所有“全屏”按钮 ================= */
  function hideFullscreenButtons() {
    document
      .querySelectorAll('button, a, [role="button"], .el-button')
      .forEach(function (el) {
        const text = (el.textContent || '').replace(/\s+/g, '');
        if (
          text === '全屏' ||
          text === '取消全屏' ||
          text === '退出全屏' ||
          text === '全屏查看'
        ) {
          el.classList.add('tj-hide-fullscreen');
        }
      });
  }

  /* ================= 通知标题栏高度变化时同步正文顶部留白 ================= */
  function updateNoticeHeaderOffset() {
    document
      .querySelectorAll('.el-dialog__wrapper:has(.info-content) .el-dialog')
      .forEach(function (dialog) {
        const header = dialog.querySelector('.el-dialog__header');
        const body = dialog.querySelector('.el-dialog__body');
        if (!header || !body) return;

        const height = Math.ceil(header.getBoundingClientRect().height);
        if (!height) return;

        const target = height + 10;
        if (parseFloat(body.style.paddingTop) === target) return;
        body.style.setProperty('padding-top', target + 'px', 'important');
      });
  }

  function updateTabBarOffset() {
    const container = document.querySelector('.edu-container');
    if (!container) return;

    let top = 52;
    const nav = document.querySelector('.tab-nav');
    if (document.documentElement.classList.contains('tj-tabs-open') && nav) {
      if (getComputedStyle(nav).display !== 'none') {
        const height = Math.ceil(nav.getBoundingClientRect().height);
        if (height > 0) top += height;
      }
    }

    if (parseFloat(container.style.paddingTop) === top) return;
    container.style.setProperty('padding-top', top + 'px', 'important');
  }

  /* ================= 只自动关闭指定提示 ================= */
  const TARGET_TEXT = '学生不可使用未审核列表功能';
  const handled = new WeakSet();
  let scheduled = false;

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const inline = el.style && el.style.display;
    if (inline === 'none') return false;
    return getComputedStyle(el).display !== 'none';
  }

  function closeTargetAlert() {
    scheduled = false;

    document
      .querySelectorAll('.el-dialog__wrapper.edu-message-box')
      .forEach(function (wrapper) {
        const body = wrapper.querySelector('.el-dialog__body');
        if (!body || !body.textContent.includes(TARGET_TEXT)) return;

        if (!isVisible(wrapper)) {
          handled.delete(wrapper);
          return;
        }

        if (handled.has(wrapper)) return;
        handled.add(wrapper);

        const confirmBtn = wrapper.querySelector(
          '.el-dialog__footer .el-button--primary'
        );

        if (confirmBtn) {
          // 走系统自己的关闭逻辑，避免遮罩层残留
          confirmBtn.click();
        } else {
          wrapper.style.setProperty('display', 'none', 'important');
        }
      });
  }

  function run() {
    if (!document.querySelector('.edu-menus-box')) popupLevel = 2;
    ensureTabToggle();
    ensureShortcutIcons();
    equalizeTimetableHeights();
    moveSelectionColumnsToEnd();
    autoOpenTopMenu();
    decorateTopMenu();
    arrangeTopMenu();
    ensureMenuPopup();
    moveDialogsToBody();
    hideFullscreenButtons();
    updateNoticeHeaderOffset();
    updateTabBarOffset();
    closeTargetAlert();
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(run);
  }

  new MutationObserver(schedule).observe(document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class']
  });

  setupSwipeGestures();
  setupNoticeMoreLink();
  schedule();
  ensureTabToggle();
  ensureShortcutIcons();
  equalizeTimetableHeights();
  moveSelectionColumnsToEnd();
  autoOpenTopMenu();
  decorateTopMenu();
  arrangeTopMenu();
  ensureMenuPopup();
  moveDialogsToBody();
  hideFullscreenButtons();
  updateNoticeHeaderOffset();
  updateTabBarOffset();
})();
