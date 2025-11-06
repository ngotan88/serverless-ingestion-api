import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, ScanCommand, GetCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({});
const ddbDocClient = DynamoDBDocumentClient.from(client);

// Table name from environment variable
const TABLE_NAME = process.env.TABLE_NAME;

export const handler = async (event) => {
  const method = event.httpMethod;

  try {
    if (method === "POST") {
      // Parse JSON body
      const data = JSON.parse(event.body);

      // Use provided id if exists, otherwise generate a UUID
      const id = data.id || uuidv4();
      const item = { id, ...data };

      // Save item to DynamoDB
      await ddbDocClient.send(new PutCommand({
        TableName: TABLE_NAME,
        Item: item
      }));

      return {
        statusCode: 200,
        body: JSON.stringify({ message: "Item saved", item }),
      };
    }

    if (method === "GET") {
      const id = event.queryStringParameters?.id;

      if (id) {
        // Retrieve a single item by ID
        const result = await ddbDocClient.send(new GetCommand({
          TableName: TABLE_NAME,
          Key: { id }
        }));

        if (!result.Item) {
          return {
            statusCode: 404,
            body: JSON.stringify({ message: "Item not found" }),
          };
        }

        return {
          statusCode: 200,
          body: JSON.stringify(result.Item),
        };
      } else {
        // Retrieve all items
        const result = await ddbDocClient.send(new ScanCommand({
          TableName: TABLE_NAME
        }));

        return {
          statusCode: 200,
          body: JSON.stringify(result.Items),
        };
      }
    }

    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Unsupported HTTP method" }),
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Server error", error: error.message }),
    };
  }
};
