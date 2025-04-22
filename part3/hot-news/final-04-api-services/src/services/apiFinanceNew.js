export async function getFinanceNews() {
  const response = await fetch(
    "https://www.mxnzp.com/api/news/list/v2?typeId=535&page=1&app_id=ojlfvmmmkjohhcup&app_secret=aKjHA6is0gA5x0x7getqvxjJWsF1xlb2"
  );
  const data = await response.json();

  return data.data;
}
