document.addEventListener('DOMContentLoaded', function()
{
    document.querySelectorAll('div.f-carousel').forEach(function(element)
    {
        new Carousel(element);
    });
});
