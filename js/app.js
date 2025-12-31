/**
 * 知识文件提交入库管理系统 - 通用交互逻辑
 */

// ========================================
// Toast 提示消息
// ========================================

/**
 * 显示 Toast 提示消息
 * @param {string} message - 提示消息内容
 * @param {string} type - 消息类型: 'success' | 'error' | 'warning' | 'info'
 * @param {number} duration - 显示时长（毫秒），默认 3000
 */
function showToast(message, type = 'info', duration = 3000) {
  // 创建容器（如果不存在）
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // 创建 Toast 元素
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  // 图标映射
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-content">${message}</span>
    <span class="toast-close" onclick="this.parentElement.remove()">✕</span>
  `;

  // 添加到容器
  container.appendChild(toast);

  // 自动移除
  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s ease-out';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}

// 添加 Toast 移除动画
const style = document.createElement('style');
style.textContent = `
  @keyframes toastSlideOut {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(-20px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ========================================
// 确认对话框
// ========================================

/**
 * 显示确认对话框
 * @param {string} message - 确认消息内容
 * @param {string} title - 对话框标题
 * @returns {Promise<boolean>} - 用户是否确认
 */
function showConfirm(message, title = '确认操作') {
  return new Promise((resolve) => {
    // 创建遮罩层
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.style.display = 'flex';

    // 创建对话框
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.maxWidth = '400px';

    modal.innerHTML = `
      <div class="modal-header">
        <h3 class="modal-title">${title}</h3>
      </div>
      <div class="modal-body">
        <p style="font-size: 14px; color: var(--text-regular); line-height: 1.6;">${message}</p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-default" id="cancelBtn">取消</button>
        <button class="btn btn-primary" id="confirmBtn">确定</button>
      </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // 确认按钮
    document.getElementById('confirmBtn').addEventListener('click', () => {
      overlay.remove();
      resolve(true);
    });

    // 取消按钮
    document.getElementById('cancelBtn').addEventListener('click', () => {
      overlay.remove();
      resolve(false);
    });

    // 点击遮罩不关闭
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        // 可以选择是否允许点击遮罩关闭
        // overlay.remove();
        // resolve(false);
      }
    });
  });
}

// 覆盖原生 confirm
window.confirm = function(message) {
  return showConfirm(message);
};

// ========================================
// 工具函数
// ========================================

/**
 * 防抖函数
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 防抖后的函数
 */
function debounce(func, wait = 500) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * 节流函数
 * @param {Function} func - 要节流的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 节流后的函数
 */
function throttle(func, wait = 200) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, wait);
    }
  };
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @returns {string} - 格式化后的文件大小
 */
function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
}

/**
 * 格式化日期时间
 * @param {Date|string|number} date - 日期对象、日期字符串或时间戳
 * @param {string} format - 格式模板，默认 'YYYY-MM-DD HH:mm:ss'
 * @returns {string} - 格式化后的日期时间字符串
 */
function formatDateTime(date, format = 'YYYY-MM-DD HH:mm:ss') {
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
}

/**
 * 获取文件扩展名
 * @param {string} filename - 文件名
 * @returns {string} - 文件扩展名（小写）
 */
function getFileExtension(filename) {
  return filename.split('.').pop().toLowerCase();
}

/**
 * 获取文件图标（Emoji）
 * @param {string} filename - 文件名
 * @returns {string} - 文件图标
 */
function getFileIcon(filename) {
  const ext = getFileExtension(filename);
  const icons = {
    doc: '📄',
    docx: '📄',
    md: '📝',
    markdown: '📝',
    pdf: '📕',
    xls: '📊',
    xlsx: '📊'
  };
  return icons[ext] || '📄';
}

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @returns {Promise<boolean>} - 是否复制成功
 */
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // 降级方案
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      return success;
    }
  } catch (err) {
    console.error('复制失败:', err);
    return false;
  }
}

/**
 * 下载文件
 * @param {string} url - 文件URL
 * @param {string} filename - 下载后的文件名
 */
function downloadFile(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || 'download';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * 深拷贝对象
 * @param {*} obj - 要拷贝的对象
 * @returns {*} - 拷贝后的新对象
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof Array) return obj.map(item => deepClone(item));

  const clonedObj = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
}

/**
 * 生成唯一ID
 * @returns {string} - 唯一ID
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// ========================================
// 表单验证
// ========================================

/**
 * 验证邮箱地址
 * @param {string} email - 邮箱地址
 * @returns {boolean} - 是否有效
 */
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * 验证手机号（中国大陆）
 * @param {string} phone - 手机号
 * @returns {boolean} - 是否有效
 */
function isValidPhone(phone) {
  const regex = /^1[3-9]\d{9}$/;
  return regex.test(phone);
}

/**
 * 验证URL
 * @param {string} url - URL地址
 * @returns {boolean} - 是否有效
 */
function isValidURL(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// ========================================
// DOM 操作工具
// ========================================

/**
 * 查询元素（不存在返回 null）
 * @param {string} selector - 选择器
 * @param {Element} parent - 父元素，默认为 document
 * @returns {Element|null} - 查询结果
 */
function $(selector, parent = document) {
  return parent.querySelector(selector);
}

/**
 * 查询所有元素
 * @param {string} selector - 选择器
 * @param {Element} parent - 父元素，默认为 document
 * @returns {NodeList} - 查询结果
 */
function $$(selector, parent = document) {
  return parent.querySelectorAll(selector);
}

/**
 * 添加类名
 * @param {Element} element - 元素
 * @param {...string} classNames - 类名
 */
function addClass(element, ...classNames) {
  element.classList.add(...classNames);
}

/**
 * 移除类名
 * @param {Element} element - 元素
 * @param {...string} classNames - 类名
 */
function removeClass(element, ...classNames) {
  element.classList.remove(...classNames);
}

/**
 * 切换类名
 * @param {Element} element - 元素
 * @param {string} className - 类名
 */
function toggleClass(element, className) {
  element.classList.toggle(className);
}

/**
 * 检查是否有类名
 * @param {Element} element - 元素
 * @param {string} className - 类名
 * @returns {boolean} - 是否有该类名
 */
function hasClass(element, className) {
  return element.classList.contains(className);
}

// ========================================
// 初始化
// ========================================

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
  // 为所有 tooltip 添加事件监听
  const tooltips = document.querySelectorAll('[data-tooltip]');
  tooltips.forEach(element => {
    element.addEventListener('mouseenter', function() {
      const tooltipText = this.getAttribute('data-tooltip');
      // 可以在这里实现自定义 tooltip
    });
  });

  // 为所有需要确认的按钮添加事件监听
  const confirmButtons = document.querySelectorAll('[data-confirm]');
  confirmButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const message = this.getAttribute('data-confirm');
      if (!confirm(message)) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  });

  console.log('知识文件提交入库管理系统已加载');
});

// ========================================
// 导出工具函数（如果使用模块化）
// ========================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    showToast,
    showConfirm,
    debounce,
    throttle,
    formatFileSize,
    formatDateTime,
    getFileExtension,
    getFileIcon,
    copyToClipboard,
    downloadFile,
    deepClone,
    generateId,
    isValidEmail,
    isValidPhone,
    isValidURL,
    $,
    $$,
    addClass,
    removeClass,
    toggleClass,
    hasClass
  };
}
