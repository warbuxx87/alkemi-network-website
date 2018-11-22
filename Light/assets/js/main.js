$(document).ready(function(){

    'use strict';

	$('body').scrollspy({ target: '#navbar-example' })

	// -----------------------------------------
    // fixed-top
    // -----------------------------------------
	$(document).scroll(function () {
		var $nav = $(".fixed-top");
		$nav.toggleClass('scrolled', $(this).scrollTop() > $nav.height());
	});
	jQuery(window).on('scroll resize', function () {
		var currentSection = null;
		jQuery('.section').each(function () {
			var element = jQuery(this).attr('id');
			if (jQuery('#' + element).is('*')) {
				if (jQuery(window).scrollTop() >= jQuery('#' + element).offset().top - 115)
				{
					currentSection = element;
				}
			}
		});

		jQuery('#top-nav ul li').removeClass('active').find('a[href*="#' + currentSection + '"]').parent().addClass('active');
	});



	/*----------------------------
		wavify
	------------------------------ */


	$('#feel-the-wave-two').wavify({
	  height: 40,
	  bones: 5,
	  amplitude: 30,
	  color: '#092d4c',
	  speed: .13
	});



	/*----------------------------
		 SineWaves
	------------------------------ */
	var waves = new SineWaves({
	  el: document.getElementById('waves'),
	  speed: 2,
	  width: function() {
		return $(window).width();
	  },
	  height: function() {
		return $(window).height();
	  },
	  wavesWidth: '100%',
	  ease: 'SineInOut',
	  waves: [
		{
		  timeModifier: 1,
		  lineWidth: 3,
		  amplitude: 150,
		  wavelength: 200,
		  segmentLength: 20
		},
		{
		  timeModifier: 1,
		  lineWidth: 2,
		  amplitude: 150,
		  wavelength: 100
		},
		{
		  timeModifier: 1,
		  lineWidth: 1,
		  amplitude: -150,
		  wavelength: 50,
		  segmentLength: 10
		},
		{
		  timeModifier: 1,
		  lineWidth: 0.5,
		  amplitude: -100,
		  wavelength: 100,
		  segmentLength: 10
		}
	  ],
	  initialize: function (){},
	  resizeEvent: function() {
		var gradient = this.ctx.createLinearGradient(0, 0, this.width, 0);
		gradient.addColorStop(0,"rgba(0, 0, 0, 0)");
		gradient.addColorStop(0.5,"rgba(255, 255, 255, 0.5)");
		gradient.addColorStop(1,"rgba(0, 0, 0, 0)");
		var index = -1;
		var length = this.waves.length;
		  while(++index < length){
		  this.waves[index].strokeStyle = gradient;
		}
		// Clean Up
		index = void 0;
		length = void 0;
		gradient = void 0;
	  }
	});


	// -----------------------------------------


}); // JQuery end
