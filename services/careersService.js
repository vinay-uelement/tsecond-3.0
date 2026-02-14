const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const TENANT_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG?.replace(/['"]/g, '') || "admin-1765795496951";

/**
 * Fetch all public career listings
 */
export async function fetchCareers(params = {}) {
  try {
    const queryParams = new URLSearchParams();
    
    if (params.page) queryParams.append('page', params.page);
    if (params.limit) queryParams.append('limit', params.limit);
    if (params.search) queryParams.append('search', params.search);
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.order) queryParams.append('order', params.order);

    const url = `${API_BASE_URL}/public/careers?${queryParams.toString()}`;

    console.log('🔍 Fetching careers:', url); // ✅ Debug

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Tenant-Slug': TENANT_SLUG,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('❌ Error fetching careers:', error);
    throw error;
  }
}

/**
 * Fetch single career posting by ID
 */
export async function fetchCareerById(id) {
  try {
    const url = `${API_BASE_URL}/public/careers/${id}`;

    console.log('🔍 Fetching career by ID:', { id, url, tenant: TENANT_SLUG }); 

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Tenant-Slug': TENANT_SLUG,
      },
      cache: 'no-store',
    });

    console.log('📡 Response status:', response.status); 

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Job not found');
      }
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Career data:', data); 
    
    return data;
  } catch (error) {
    console.error('❌ Error fetching career:', error);
    throw error;
  }
}
