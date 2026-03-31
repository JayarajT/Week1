//if else and switch case

let browser="chrome"

if (browser=="chrome")
{
    console.log("open chrome")
}

else
{
    console.log("don't launch")
}

let testtype='sanity'

switch(testtype)
{
    case ("smoke") : console.log("Test type is smoke")
    break;

    case("sanity") : console.log("Test type is sanity")
}