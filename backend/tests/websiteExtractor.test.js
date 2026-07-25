import { jest } from "@jest/globals";


jest.unstable_mockModule("axios",()=>({

    default:{
        get:jest.fn()
    }

}));


const axios = await import("axios");

const {extractWebsiteData} =
await import("../src/services/websiteExtractor.js");



describe("Website Extractor",()=>{


test("should extract website information from HTML",async()=>{


axios.default.get.mockResolvedValue({

data:`

<html>

<head>

<title>Test Site</title>

<meta 
name="description"
content="Testing website">

</head>


<body>

<h1>Hello</h1>

<a href="#">Link</a>

<img src="test.png">


</body>

</html>

`

});



const result =
await extractWebsiteData(
"https://test.com"
);



expect(result.title)
.toBe("Test Site");


expect(result.description)
.toBe("Testing website");


expect(result.links)
.toBe(1);


expect(result.images)
.toBe(1);


});


});