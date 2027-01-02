import { WebSocket } from "ws";
import type CarState from "./interface/CarState";
import ExtractMessageIntext from "./messages/ExtractMessageIntent";
import { selectParsingFactory } from "./messages/parseMessage/selectParsingFactory";
import { ParseInitializationAction, ParseServerSnapshot, type ParseMessageAbstract } from "./messages/parseMessage/parseMessage";
import { selectWritingFactory } from "./messages/writeMessage/selectWritingFactory";
import type { WriteMessageAbstract } from "./messages/writeMessage/writeMessage";
import type PlayerInitialization from "./interface/PlayerInitialization";

export default 
class ClientConnection 
{
    private ConnectionToServer !: WebSocket;

    PlayersAndCarStates : Map<number, CarState> = 
    new Map<number, CarState>(); 

    PlayersAndInitializedValues : Map<number , PlayerInitialization> =
    new Map<number , PlayerInitialization>;

    connect( p_s_URL : string )
    {
        this.ConnectionToServer = new WebSocket(p_s_URL);
        this.ConnectionToServer.on("message", (message) => 
                                    {this.handleServerMessage(String(message))})
        this.ConnectionToServer.on(
            "close", () => console.log("disconnected")
        )
    }

    handleServerMessage( p_s_Message : string)
    {   
        const MessageIntent = 
        ExtractMessageIntext(p_s_Message);

        // message after the INTENT
        const ClippedMessage : string =
        p_s_Message.substring(
            p_s_Message.indexOf(" "), 
            p_s_Message.length
        );

        const MessageParser : ParseMessageAbstract | undefined = 
        selectParsingFactory(MessageIntent);

        if(MessageParser != undefined)
        {

            if(MessageParser instanceof ParseServerSnapshot)
            {
                this.PlayersAndCarStates =
                    MessageParser.ParseMessageToObject(
                        ClippedMessage
                ); 
            }
            
            else if(MessageParser instanceof ParseInitializationAction)
            {
                this.PlayersAndInitializedValues =
                    MessageParser.ParseMessageToObject(
                        ClippedMessage
                ); 
            }

        }
    }  

    handleSendMessage( 
        p_s_PlayerMessageIntent : string,
        p_s_PlayerMessageContent : any 
    ) : void 
    {

        const MessageWriter : WriteMessageAbstract | undefined = 
        selectWritingFactory(p_s_PlayerMessageIntent);

        if(!MessageWriter) return;

        const MessageWritten : string = 
        MessageWriter.WriteObjectToMessage(p_s_PlayerMessageContent)

        this.ConnectionToServer.send(MessageWritten);
    }

}