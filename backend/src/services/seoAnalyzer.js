export function analyzeSEO(data){
    
    return {

        titleExists:
            Boolean(data.title),

        descriptionExists:
            Boolean(data.description),

        headingStructure:
            Boolean(data.headings.h1),

        score: calculateScore(data)
    }
}

function calculateScore(data){

    let score=0;

    if(data.title)
        score+=30;

    if(data.description)
        score+=30;

    if(data.headings.h1)
        score+=40;

    return score;

}