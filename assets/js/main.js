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
	  height: 30,
	  bones: 5,
	  amplitude: 25,
	  color: '#092d4c',
	  speed: .13
	});




	// -----------------------------------------

  $(window).on('load', function() { // makes sure the whole site is loaded
    $('#status').fadeOut(); // will first fade out the loading animation
    $('#preloader').delay(350).fadeOut('slow'); // will fade out the white DIV that covers the website.
    $('body').delay(350).css({'overflow':'visible'});
  })
  
}); // JQuery end
