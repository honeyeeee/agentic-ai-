import client from "../lib/openai";
import { getWeather } from "../tools/weather";
export async function POST(request) {
    const body = await request.json()
    const {message}= body

    //  response
    const response = await client.responses.create({
        model:'gpt-5-nano',
        instructions:'you always reply in english in 40 words',
        // text:{
        //     format:{
        //         type:'json_schema'
        //     }
        // },
        input:message,
       tools: [
  {
    type: "function",

    name: "getWeather",

    description: "Get current weather of a city",

    parameters: {
      type: "object",
      properties: {
        city: {
          type: "string",
        },
      },
      required: ["city"],
      additionalProperties: false,
    },
  },
]

    })

    const toolcall= response.output.find(item =>item.type==='function_call')
    const args = JSON.parse(toolcall.arguments)
    console.log( 'from args',args)

    // weather
    const weather = await getWeather(args.city)
    // console.log(weather)
    console.log("Weather Object:", weather);



    //  second response from ai to give info in siple language
const finalResponse = await client.responses.create({
  model: "gpt-5-nano",

  previous_response_id: response.id,

  input: [
    {
      type: "function_call_output",
      call_id: toolcall.call_id,
      output: JSON.stringify(weather),
    },
  ],
});
// console.log(finalResponse)
    
    return Response.json({
success :'true',
ans : finalResponse.output_text

    })
}


