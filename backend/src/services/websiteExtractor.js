import axios from "axios";
import * as cheerio from 'cheerio';


export async function extractWebsiteData(url){
    const response = await axios.get(url);
    const html = response.data;
    const $ = cheerio.load(html);
    return {
        title:
            $("title").text(),
        description:
            $('meta[name="description"]').attr("content"),
        headings:{
            h1:$("h1").text(),
            h2:$("h2").text()
        },
        links:
            $("a").length,
        images:
            $("img").length,
        htmlLength:
            html.length
    };
}