;(function () {
	
	'use strict';



	var isMobile = {
		Android: function() {
			return navigator.userAgent.match(/Android/i);
		},
			BlackBerry: function() {
			return navigator.userAgent.match(/BlackBerry/i);
		},
			iOS: function() {
			return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
			Opera: function() {
			return navigator.userAgent.match(/Opera Mini/i);
		},
			Windows: function() {
			return navigator.userAgent.match(/IEMobile/i);
		},
			any: function() {
			return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
		}
	};

	var fullHeight = function() {

		if ( !isMobile.any() ) {
			$('.js-fullheight').css('height', $(window).height());
			$(window).resize(function(){
				$('.js-fullheight').css('height', $(window).height());
			});
		}

	};


	// Animations
	var contentWayPoint = function() {
		var i = 0;
		$('.animate-box').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .animate-box.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight animated');
							} else {
								el.addClass('fadeInUp animated');
							}

							el.removeClass('item-animate');
						},  k * 200, 'easeInOutExpo' );
					});
					
				}, 100);
				
			}

		} , { offset: '85%' } );
	};


	var burgerMenu = function() {

		$('.js-colorlib-nav-toggle').on('click', function(event){
			event.preventDefault();
			var $this = $(this);

			if ($('body').hasClass('offcanvas')) {
				$this.removeClass('active');
				$('body').removeClass('offcanvas');
				$this.attr('aria-expanded', 'false');
			} else {
				$this.addClass('active');
				$('body').addClass('offcanvas');	
				$this.attr('aria-expanded', 'true');
			}
		});



	};

	// Click outside of offcanvass
	var mobileMenuOutsideClick = function() {

		$(document).click(function (e) {
	    var container = $("#colorlib-aside, .js-colorlib-nav-toggle");
	    if (!container.is(e.target) && container.has(e.target).length === 0) {

	    	if ( $('body').hasClass('offcanvas') ) {

    			$('body').removeClass('offcanvas');
    			$('.js-colorlib-nav-toggle').removeClass('active');
				$('.js-colorlib-nav-toggle').attr('aria-expanded', 'false');
			
	    	}
	    	
	    }
		});

		$(window).scroll(function(){
			if ( $('body').hasClass('offcanvas') ) {

    			$('body').removeClass('offcanvas');
    			$('.js-colorlib-nav-toggle').removeClass('active');
				$('.js-colorlib-nav-toggle').attr('aria-expanded', 'false');
			
	    	}
		});

	};

	var clickMenu = function() {

		$('#navbar a:not([class="external"])').click(function(event){
			var section = $(this).data('nav-section'),
				navbar = $('#navbar');

				if ( $('[data-section="' + section + '"]').length ) {
			    	$('html, body').animate({
			        	scrollTop: $('[data-section="' + section + '"]').offset().top - 55
			    	}, 500);
			   }

		    if ( navbar.is(':visible')) {
		    	navbar.removeClass('in');
		    	navbar.attr('aria-expanded', 'false');
		    	$('.js-colorlib-nav-toggle').removeClass('active');
				$('body').removeClass('offcanvas');
				$('.js-colorlib-nav-toggle').attr('aria-expanded', 'false');
		    }

		    event.preventDefault();
		    return false;
		});


	};

	// Reflect scrolling in navigation
	var navActive = function(section) {

		var $el = $('#navbar > ul');
		$el.find('li').removeClass('active');
		$el.each(function(){
			$(this).find('a[data-nav-section="'+section+'"]').closest('li').addClass('active');
		});

	};

	var navigationSection = function() {

		var $section = $('section[data-section]');
		
		$section.waypoint(function(direction) {
		  	
		  	if (direction === 'down') {
		    	navActive($(this.element).data('section'));
		  	}
		}, {
	  		offset: '150px'
		});

		$section.waypoint(function(direction) {
		  	if (direction === 'up') {
		    	navActive($(this.element).data('section'));
		  	}
		}, {
		  	offset: function() { return -$(this.element).height() + 155; }
		});

	};






	var sliderMain = function() {
		
	  	$('#colorlib-hero .flexslider').flexslider({
			animation: "fade",
			slideshow: false,
			directionNav: false,
			controlNav: false,
			start: function(){
				setTimeout(function(){
					$('.slider-text').removeClass('animated fadeInUp');
					$('.flex-active-slide').find('.slider-text').addClass('animated fadeInUp');
				}, 500);
			},
			before: function(){
				setTimeout(function(){
					$('.slider-text').removeClass('animated fadeInUp');
					$('.flex-active-slide').find('.slider-text').addClass('animated fadeInUp');
				}, 500);
			}

	  	});

	};

	var stickyFunction = function() {
		if (!$.fn.stick_in_parent) {
			return;
		}

		var h = $('.image-content').outerHeight();

		if ($(window).width() <= 992 ) {
			$("#sticky_item").trigger("sticky_kit:detach");
		} else {
			$('.sticky-parent').removeClass('stick-detach');
			$("#sticky_item").trigger("sticky_kit:detach");
			$("#sticky_item").trigger("sticky_kit:unstick");
		}

		$(window).resize(function(){
			var h = $('.image-content').outerHeight();
			$('.sticky-parent').css('height', h);


			if ($(window).width() <= 992 ) {
				$("#sticky_item").trigger("sticky_kit:detach");
			} else {
				$('.sticky-parent').removeClass('stick-detach');
				$("#sticky_item").trigger("sticky_kit:detach");
				$("#sticky_item").trigger("sticky_kit:unstick");

				$("#sticky_item").stick_in_parent();
			}
			

			

		});

		$('.sticky-parent').css('height', h);

		$("#sticky_item").stick_in_parent();

	};

	var initPortfolioUI = function() {
		// 1. Light / Dark theme toggle
		var root = document.documentElement;
		var themeBtn = document.getElementById('theme-toggle');
		var savedTheme = null;
		try {
			savedTheme = localStorage.getItem('portfolio-theme');
		} catch (e) {}
		if (savedTheme === 'dark') {
			root.setAttribute('data-theme', 'dark');
			if (themeBtn) themeBtn.innerHTML = '&#9728;';
		}
		if (themeBtn) {
			themeBtn.addEventListener('click', function() {
				var isDark = root.getAttribute('data-theme') === 'dark';
				var nextTheme = isDark ? 'light' : 'dark';
				if (nextTheme === 'dark') {
					root.setAttribute('data-theme', 'dark');
					themeBtn.innerHTML = '&#9728;';
				} else {
					root.removeAttribute('data-theme');
					themeBtn.innerHTML = '&#9790;';
				}
				try {
					localStorage.setItem('portfolio-theme', nextTheme);
				} catch (e) {}
			});
		}

		// 2. Project category filtering
		var filterBtns = document.querySelectorAll('.filter-btn');
		var projectItems = document.querySelectorAll('[data-category]');
		filterBtns.forEach(function(btn) {
			btn.addEventListener('click', function() {
				var filter = btn.getAttribute('data-filter');
				filterBtns.forEach(function(b) { b.classList.remove('active'); });
				btn.classList.add('active');
				projectItems.forEach(function(item) {
					var cats = (item.getAttribute('data-category') || '').split(/\s+/);
					if (filter === 'all' || cats.indexOf(filter) !== -1) {
						item.classList.remove('is-hidden');
						item.style.display = '';
					} else {
						item.classList.add('is-hidden');
						item.style.display = 'none';
					}
				});
				if (window.Waypoint && Waypoint.refreshAll) {
					Waypoint.refreshAll();
				}
			});
		});

		// 3. Veggie Vendor architecture tabs
		var tabBtns = document.querySelectorAll('.arch-tab-btn');
		var tabPanels = document.querySelectorAll('.arch-tab-panel');
		tabBtns.forEach(function(btn) {
			btn.addEventListener('click', function() {
				var targetId = btn.getAttribute('data-tab');
				tabBtns.forEach(function(b) {
					b.classList.remove('active');
					b.setAttribute('aria-selected', 'false');
				});
				tabPanels.forEach(function(panel) {
					panel.classList.remove('active');
				});
				btn.classList.add('active');
				btn.setAttribute('aria-selected', 'true');
				var targetPanel = document.getElementById(targetId);
				if (targetPanel) targetPanel.classList.add('active');
			});
		});

		// 4. Certificate preview modal
		var certModal = document.getElementById('cert-modal');
		var certImg = document.getElementById('cert-modal-img');
		var certTitle = document.getElementById('cert-modal-title');
		var certClose = document.getElementById('cert-modal-close');
		var closeCertModal = function() {
			if (!certModal) return;
			certModal.classList.remove('open');
			document.body.classList.remove('modal-open');
			if (certImg) certImg.setAttribute('src', '');
		};
		document.querySelectorAll('.btn-cert-preview').forEach(function(btn) {
			btn.addEventListener('click', function() {
				if (!certModal || !certImg || !certTitle) return;
				certImg.setAttribute('src', btn.getAttribute('data-cert-src') || '');
				certTitle.textContent = btn.getAttribute('data-cert-title') || 'Credential Preview';
				certModal.classList.add('open');
				document.body.classList.add('modal-open');
			});
		});
		if (certClose) certClose.addEventListener('click', closeCertModal);
		if (certModal) {
			certModal.addEventListener('click', function(e) {
				if (e.target === certModal) closeCertModal();
			});
		}

		// 5. Copy email action
		var copyBtn = document.getElementById('copy-email-btn');
		if (copyBtn) {
			copyBtn.addEventListener('click', function() {
				var email = copyBtn.getAttribute('data-email') || '';
				var finishCopy = function() {
					copyBtn.textContent = 'Copied!';
					setTimeout(function() { copyBtn.textContent = 'Copy'; }, 1800);
				};
				if (navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(email).then(finishCopy).catch(finishCopy);
				} else {
					var ta = document.createElement('textarea');
					ta.value = email;
					document.body.appendChild(ta);
					ta.select();
					try { document.execCommand('copy'); } catch (e) {}
					document.body.removeChild(ta);
					finishCopy();
				}
			});
		}

		// 6. Veggie Vendor architecture layer pop-up modal
		var archModal = document.getElementById('arch-modal');
		var archModalStep = document.getElementById('arch-modal-step');
		var archModalTitle = document.getElementById('arch-modal-title');
		var archModalCounter = document.getElementById('arch-modal-counter');
		var archModalClose = document.getElementById('arch-modal-close');
		var archModalPrev = document.getElementById('arch-modal-prev');
		var archModalNext = document.getElementById('arch-modal-next');
		var archNodes = document.querySelectorAll('.arch-node[data-arch-index]');
		var archPanes = document.querySelectorAll('.arch-modal-pane');
		var archMeta = {
			1: { step: '01 · Client & Mobile', title: 'React 18 PWA + Android APK' },
			2: { step: '02 · API & Agent Gateway', title: 'Flask 3 + FastAPI + MCP' },
			3: { step: '03 · AI, ML & Guardrails', title: 'Hybrid RAG, Text-to-SQL & Vision' },
			4: { step: '04 · Hybrid Cloud & CI/CD', title: 'Turso + MongoDB + PySpark' }
		};
		var currentArchIndex = 1;

		var openArchModal = function(idx) {
			if (!archModal) return;
			currentArchIndex = idx;
			archNodes.forEach(function(n) {
				n.classList.toggle('active', Number(n.getAttribute('data-arch-index')) === idx);
			});
			archPanes.forEach(function(pane) {
				pane.hidden = pane.id !== ('arch-pane-' + idx);
			});
			if (archMeta[idx]) {
				if (archModalStep) archModalStep.textContent = archMeta[idx].step;
				if (archModalTitle) archModalTitle.textContent = archMeta[idx].title;
			}
			if (archModalCounter) archModalCounter.textContent = idx + ' / 4';
			archModal.classList.add('open');
			document.body.classList.add('modal-open');
		};

		var closeArchModal = function() {
			if (!archModal) return;
			archModal.classList.remove('open');
			document.body.classList.remove('modal-open');
			archNodes.forEach(function(n) { n.classList.remove('active'); });
		};

		archNodes.forEach(function(node) {
			node.addEventListener('click', function() {
				var idx = Number(node.getAttribute('data-arch-index')) || 1;
				openArchModal(idx);
			});
		});
		if (archModalClose) archModalClose.addEventListener('click', closeArchModal);
		if (archModal) {
			archModal.addEventListener('click', function(e) {
				if (e.target === archModal) closeArchModal();
			});
		}
		if (archModalPrev) {
			archModalPrev.addEventListener('click', function() {
				openArchModal(currentArchIndex <= 1 ? 4 : currentArchIndex - 1);
			});
		}
		if (archModalNext) {
			archModalNext.addEventListener('click', function() {
				openArchModal(currentArchIndex >= 4 ? 1 : currentArchIndex + 1);
			});
		}
		document.addEventListener('keydown', function(e) {
			if (e.key === 'Escape') {
				closeCertModal();
				closeArchModal();
			}
		});
	};

	// Document on load.
	$(function(){
		fullHeight();
		contentWayPoint();
		burgerMenu();

		clickMenu();
		// navActive();
		navigationSection();
		// windowScroll();


		mobileMenuOutsideClick();
		sliderMain();
		stickyFunction();
		initPortfolioUI();
	});


}());