
from mcp.server.fastmcp import FastMCP
import httpx

mcp = FastMCP("my-api-server")

API_URL = "https://jsonplaceholder.typicode.com"


@mcp.tool()
async def get_post(post_id: int) -> dict:
    """Get a post using its ID."""
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{API_URL}/posts/{post_id}")
        response.raise_for_status()
        return response.json()


@mcp.tool()
async def count_posts_by_user(user_id: int) -> int:
    """Count how many posts belong to a user."""
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{API_URL}/posts",
            params={"userId": user_id}
        )
        response.raise_for_status()
        return len(response.json())


if __name__ == "__main__":
    mcp.run()
