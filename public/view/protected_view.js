export async function loadprotectedView() {
    const response = await fetch ('/view/templates/protected_page_template.html',
    {cache: 'no-store'}); 
    return await response.text();
}