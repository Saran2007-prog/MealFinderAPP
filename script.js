$(document).ready(function(){
     $(window).resize(()=>{
                    if($(window).width()<576){
                         $("#search-box").addClass("search-box2").removeClass("search-box");
                        
                     }else{
                         $("#search-box").addClass("search-box").removeClass("search-box2");
                        
                      }       
    });
     
});
$(document).ready(function (){

        fetchrondommeal();

        $(document).on("click","#meal",function (){
            let mealID = $(this).data("id");
            loadmealonmodal(mealID);

            $("#meal-modal").fadeIn();
        });
        $(".close-btn").on("click",function (){
             $("#meal-modal").fadeOut();
        });

$(window).on("click",function (e){
        if(e.target.id === "meal-modal"){
            $("#meal-modal").fadeOut();
        }
});
$("#search-btn").on("click",function(){
    let query = $("#search").val().trim();
    if(query!==""){
            searchmeal(query);
    }else{
          fetchrondommeal();
    }
})        
});
function searchmeal(query){
         $("#meal-list").html("<p id='meal-loading'>Searching...</p>"); 
         $.ajax({
            url:`https://www.themealdb.com/api/json/v1/1/search.php?s=${query} `,
            method:"GET",
            success: function (data){
                   $("meal-list").html("") ;
                   $("#meal-loading").hide();

                   if(data.meals){
                    data.meals.forEach((meal)=>{
                        foodcard(meal);
                    })
                   } else {
                    $("#meal-list").html("<p style='text-align:center;'>No Meal Found..</p>")
                   }
            },
        });  
};
function fetchrondommeal(){
        $("#meal-list").html("<p id='meal-loading'>Loading Meals...</p>");
        let mealsloaded=0;
        for(let i=0;i<15;i++){
            $.ajax({
                url:`https://www.themealdb.com/api/json/v1/1/random.php`,
                method:"GET",
                success:function(data){
                    // console.log(data.meals[0]);
                    foodcard(data.meals[0])
                    mealsloaded++;
                    if(mealsloaded===15){
                                $("#meal-loading").hide();
                    }
                          
                }
            });
          
        }
    }
    function foodcard(meal){
        $("#meal-list").append(` <div id="meal" data-id="${meal.idMeal}">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3 title="${meal.strMeal}">${meal.strMeal}</h3>
        </div>`);
    };
    function loadmealonmodal(id){
             $("#meal-details").html("<p>Loading...</p>");
            $.ajax({
                url :`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
                method:"GET",
                success: function (data){
                    const meal = data.meals[0];
                    $("#meal-details").html(`
                        <h3>${meal.strMeal}</h3>
                        <img src = "${meal.strMealThumb}" alt="${meal.strMeal}">
                          <p>${meal.strInstructions}</p>
                          <a href="${meal.strYoutube}" target = "_blank">Watch Recipe </a>
                        `);
                },

            });
    }