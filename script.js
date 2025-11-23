// script.js — using jQuery for simple animations (scratch-coded)
$(document).ready(function(){
  // fade in main sections
  $('.section, .resume-wrap, .biodata-container').css({opacity:0, transform:'translateY(10px)'}).each(function(i){
    $(this).delay(150*i).animate({opacity:1, top:0, transform:'translateY(0px)'}, 600);
  });

  // animate skill bars
  $('.skill-fill').each(function(){
    var fill = $(this).data('fill') || '80%';
    $(this).width('0%');
    $(this).delay(300).animate({width: fill}, 900);
  });

  // smooth scroll for anchor links
  $('a[href^="#"], .topnav a').on('click', function(e){
    var href = $(this).attr('href');
    if(href.startsWith('#')){
      e.preventDefault();
      $('html,body').animate({scrollTop: $(href).offset().top}, 500);
    }
  });

  // small hover effect on project items
  $('.project').hover(function(){
    $(this).css('transform','translateY(-4px)').css('box-shadow','0 10px 24px rgba(1,22,30,0.06)');
  }, function(){
    $(this).css('transform','translateY(0)').css('box-shadow','none');
  });
});
