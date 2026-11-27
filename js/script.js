/**
 * HALDER BOOK STALL (হালদার বুক স্টল) - Client Script
 * Lightweight, accessible interactions, offline QR code, live store open status, and sharing.
 */

(function () {
  'use strict';

  // Configurable Store Details
  const STORE_CONFIG = {
    name: 'হালদার বুক স্টল',
    phone1: '8617455197', // প্রধান মোবাইল নম্বর
    phone2: '9734205871', // বিকল্প মোবাইল নম্বর
    openHour: 7, // সকাল ৭টা
    closeHour: 21 // রাত ৯টা (21:00)
  };

  document.addEventListener('DOMContentLoaded', function () {
    // ------------------------------------------
    // 1. MOBILE DRAWER NAVIGATION
    // ------------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const navLinks = document.querySelectorAll('.nav-link');

    function openMenu() {
      if (!navMenu) return;
      navMenu.classList.add('open');
      document.body.classList.add('drawer-open');
      if (mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'true');
        mobileToggle.setAttribute('aria-label', 'মেনু বন্ধ করুন');
      }
      if (drawerCloseBtn) {
        drawerCloseBtn.focus();
      }
    }

    function closeMenu() {
      if (!navMenu) return;
      navMenu.classList.remove('open');
      document.body.classList.remove('drawer-open');
      if (mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-label', 'মেনু খুলুন');
        mobileToggle.textContent = '☰';
      }
    }

    if (mobileToggle) {
      mobileToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        if (navMenu && navMenu.classList.contains('open')) {
          closeMenu();
        } else {
          openMenu();
        }
      });
    }

    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeMenu();
        if (mobileToggle) mobileToggle.focus();
      });
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    document.addEventListener('click', function (e) {
      if (navMenu && navMenu.classList.contains('open')) {
        if (!navMenu.contains(e.target) && (!mobileToggle || !mobileToggle.contains(e.target))) {
          closeMenu();
        }
      }
    });

    // ------------------------------------------
    // 2. LIVE STORE OPEN/CLOSED STATUS BADGE
    // ------------------------------------------
    const openStatusEl = document.getElementById('openStatus');

    function updateOpenStatus() {
      if (!openStatusEl) return;
      const now = new Date();
      const currentHour = now.getHours();
      const isOpen = currentHour >= STORE_CONFIG.openHour && currentHour < STORE_CONFIG.closeHour;

      if (isOpen) {
        openStatusEl.className = 'store-status-badge open';
        openStatusEl.innerHTML = '<span class="status-pulse"></span>এখন দোকান খোলা আছে (সকাল ৭টা - রাত ৯টা)';
      } else {
        openStatusEl.className = 'store-status-badge closed';
        openStatusEl.innerHTML = '<span class="status-dot-closed"></span>এখন দোকান বন্ধ (খোলার সময়: সকাল ৭টা)';
      }
    }

    updateOpenStatus();
    setInterval(updateOpenStatus, 60000); // Check every minute

    // ------------------------------------------
    // 3. PHONE CALL BUTTONS HANDLER
    // ------------------------------------------
    // All phone links with tel: are already functional HTML anchors.
    // Ensure any phone button without hardcoded number uses configured phone1.
    const navCallBtn = document.getElementById('navCallBtn');
    if (navCallBtn && STORE_CONFIG.phone1) {
      navCallBtn.setAttribute('href', 'tel:' + STORE_CONFIG.phone1);
    }

    // ------------------------------------------
    // 4. RICH SOCIAL SHARE & QR CODE MODAL
    // ------------------------------------------
    const shareModal = document.getElementById('shareModal');
    const topbarShareBtn = document.getElementById('topbarShareBtn');
    const fabShareBtn = document.getElementById('fabShareBtn');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const qrCodeContainer = document.getElementById('qrCodeContainer');
    const shareWaBtn = document.getElementById('shareWaBtn');
    const shareFbBtn = document.getElementById('shareFbBtn');
    const shareTgBtn = document.getElementById('shareTgBtn');
    const shareXBtn = document.getElementById('shareXBtn');
    const shareSmsBtn = document.getElementById('shareSmsBtn');
    const shareEmailBtn = document.getElementById('shareEmailBtn');
    const shareCopyBtn = document.getElementById('shareCopyBtn');
    const shareLinkInput = document.getElementById('shareLinkInput');
    const shareNativeBtn = document.getElementById('shareNativeBtn');
    const toastNotify = document.getElementById('toastNotify');

    let qrCodeGenerated = false;

    // Toast Notification helper
    function showToast(message) {
      if (!toastNotify) return;
      toastNotify.textContent = message;
      toastNotify.classList.add('show');
      setTimeout(function () {
        toastNotify.classList.remove('show');
      }, 3500);
    }

    function generateQrCode() {
      if (qrCodeGenerated || !qrCodeContainer || typeof QRCode === 'undefined') return;
      try {
        qrCodeContainer.innerHTML = '';
        new QRCode(qrCodeContainer, {
          text: window.location.href,
          width: 130,
          height: 130,
          colorDark: '#072c63',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
        qrCodeGenerated = true;
      } catch (err) {
        console.warn('QR Code generation notice:', err);
      }
    }

    function openShareModal() {
      if (!shareModal) return;
      generateQrCode();
      if (shareLinkInput) {
        shareLinkInput.value = window.location.href;
      }
      shareModal.classList.add('active');
      shareModal.classList.add('open');
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeShareModal() {
      if (!shareModal) return;
      shareModal.classList.remove('active');
      shareModal.classList.remove('open');
    }

    if (topbarShareBtn) {
      topbarShareBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openShareModal();
      });
    }

    if (fabShareBtn) {
      fabShareBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openShareModal();
      });
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeShareModal);
    }

    if (shareModal) {
      shareModal.addEventListener('click', function (e) {
        if (e.target === shareModal) {
          closeShareModal();
        }
      });
    }

    // Escape Key closes drawer and modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (shareModal && (shareModal.classList.contains('active') || shareModal.classList.contains('open'))) {
          closeShareModal();
        } else if (navMenu && navMenu.classList.contains('open')) {
          closeMenu();
          if (mobileToggle) mobileToggle.focus();
        }
      }
    });

    // Share Details & Direct Share URLs
    const pageUrl = window.location.href;
    const shareTitle = 'হালদার বুক স্টল — বইয়ের নির্ভরযোগ্য ঠিকানা';
    const shareText = 'হালদার বুক স্টল: স্কুল, কলেজ, ধর্মীয় ও চাকরির পরীক্ষার বইয়ের বিশ্বস্ত প্রতিষ্ঠান। নতুন ও পুরাতন বই ক্রয়-বিক্রয় সুবিধা। জয়নগর ২ নং স্টেশন বাজার, লাকি হোটেলের পাশে।';

    // ১. WhatsApp Direct Share
    if (shareWaBtn) {
      shareWaBtn.addEventListener('click', function () {
        const waUrl = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(shareTitle + '\n' + shareText + '\n\nওয়েবসাইট দেখুন: ' + pageUrl);
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    // ২. Facebook Direct Share
    if (shareFbBtn) {
      shareFbBtn.addEventListener('click', function () {
        const fbUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(pageUrl) + '&quote=' + encodeURIComponent(shareTitle);
        window.open(fbUrl, '_blank', 'noopener,noreferrer');
      });
    }

    // ৩. Telegram Direct Share
    if (shareTgBtn) {
      shareTgBtn.addEventListener('click', function () {
        const tgUrl = 'https://t.me/share/url?url=' + encodeURIComponent(pageUrl) + '&text=' + encodeURIComponent(shareTitle + '\n' + shareText);
        window.open(tgUrl, '_blank', 'noopener,noreferrer');
      });
    }

    // ৪. Twitter / X Direct Share
    if (shareXBtn) {
      shareXBtn.addEventListener('click', function () {
        const xUrl = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(pageUrl) + '&text=' + encodeURIComponent(shareTitle + ' — ' + shareText);
        window.open(xUrl, '_blank', 'noopener,noreferrer');
      });
    }

    // ৫. SMS Direct Share
    if (shareSmsBtn) {
      shareSmsBtn.addEventListener('click', function () {
        const smsUrl = 'sms:?body=' + encodeURIComponent(shareTitle + '\n' + pageUrl);
        window.location.href = smsUrl;
      });
    }

    // ৬. Email Direct Share
    if (shareEmailBtn) {
      shareEmailBtn.addEventListener('click', function () {
        const mailUrl = 'mailto:?subject=' + encodeURIComponent(shareTitle) + '&body=' + encodeURIComponent(shareText + '\n\nওয়েবসাইট লিংক: ' + pageUrl);
        window.location.href = mailUrl;
      });
    }

    // লিংক কপি ফাংশন
    function copyPageLink() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pageUrl).then(function () {
          showToast('✅ ওয়েবসাইটের লিংক কপি করা হয়েছে!');
        }).catch(function () {
          copyFallback(pageUrl);
        });
      } else {
        copyFallback(pageUrl);
      }
    }

    if (shareCopyBtn) {
      shareCopyBtn.addEventListener('click', copyPageLink);
    }

    if (shareLinkInput) {
      shareLinkInput.addEventListener('click', function() {
        this.select();
      });
    }

    function copyFallback(text) {
      const tempInput = document.createElement('input');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        showToast('✅ ওয়েবসাইটের লিংক কপি করা হয়েছে!');
      } catch (err) {
        showToast('❌ লিংক কপি করতে ব্যর্থ হয়েছে।');
      }
      document.body.removeChild(tempInput);
    }

    // ৭. অন্যান্য অ্যাপে শেয়ার করুন (Web Share API)
    if (shareNativeBtn) {
      shareNativeBtn.addEventListener('click', function () {
        if (navigator.share) {
          navigator.share({
            title: shareTitle,
            text: shareText,
            url: pageUrl
          }).catch(function (err) {
            if (err.name !== 'AbortError') {
              copyPageLink();
            }
          });
        } else {
          copyPageLink();
        }
      });
    }

    // ------------------------------------------
    // 5. ACTIVE SECTION TRACKING ON SCROLL
    // ------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    function highlightNavOnScroll() {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;

      sections.forEach(function (current) {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(function (link) {
            if (link.getAttribute('href') === '#' + sectionId) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });
  });
})();
