async function reverseGeocodeWebGratis(lat, lng) {
    const [overpassRoad, bdcData, nominatimData] = await Promise.all([
        fetchOverpassNearestRoad(lat, lng),
        fetchBigDataCloud(lat, lng),
        fetchNominatimPOI(lat, lng)
    ]);

    let namaJalan = overpassRoad || (nominatimData && nominatimData.road) || "";
    if (/^(kecamatan|kabupaten|kota|provinsi)\b/i.test(namaJalan.trim())) {
        namaJalan = "";
    }

    const rawKelurahan = (bdcData && bdcData.kelurahan) || (nominatimData && nominatimData.kelurahan) || "";
    const rawKecamatan = (bdcData && bdcData.kecamatan) || (nominatimData && nominatimData.kecamatan) || "";
    const rawKota      = (bdcData && bdcData.kota)      || (nominatimData && nominatimData.kota)      || "";
    const rawProvinsi  = (bdcData && bdcData.provinsi)  || (nominatimData && nominatimData.provinsi)  || "";

    return {
        road: namaJalan,
        kelurahan: formatWilayah(rawKelurahan, "Kel."),
        kecamatan: formatWilayah(rawKecamatan, "Kecamatan"),
        kota: formatKota(rawKota),
        provinsi: rawProvinsi.replace(/^Provinsi\s+/i, "").trim(),
        sourceLabel: "Web GPS (Overpass + BDC)"
    };
}

async function fetchOverpassNearestRoad(lat, lng) {
    try {
        const query = `[out:json][timeout:5];way(around:40,${lat},${lng})["highway"]["name"];out tags center 3;`;
        const res = await fetch("https://overpass-api.de/api/interpreter", {
            method: "POST",
            body: "data=" + encodeURIComponent(query)
        });
        if (!res.ok) return "";
        const json = await res.json();
        if (!json.elements || json.elements.length === 0) return "";

        let bestName = "";
        let minDistance = Infinity;
        for (const el of json.elements) {
            if (el.tags && el.tags.name) {
                if (el.center) {
                    const d = Math.hypot(el.center.lat - lat, el.center.lon - lng);
                    if (d < minDistance) {
                        minDistance = d;
                        bestName = el.tags.name;
                    }
                } else if (!bestName) {
                    bestName = el.tags.name;
                }
            }
        }
        return bestName.trim();
    } catch (e) {
        return "";
    }
}

async function fetchBigDataCloud(lat, lng) {
    try {
        const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=id`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        const admin = (data.localityInfo && data.localityInfo.administrative) || [];

        let kelurahan = "", kecamatan = "", kota = "";
        const provinsi = data.principalSubdivision || "";

        for (const item of admin) {
            if (item.adminLevel === 7 || item.adminLevel === 8) kelurahan = item.name;
            if (item.adminLevel === 6) kecamatan = item.name;
            if (item.adminLevel === 5) kota = item.name;
        }
        return { kelurahan, kecamatan, kota, provinsi };
    } catch (e) {
        return null;
    }
}

async function fetchNominatimPOI(lat, lng) {
    try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=id`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        const a = data.address || {};

        return {
            road: a.road || a.pedestrian || a.residential || a.neighbourhood || "",
            kelurahan: a.village || a.suburb || a.quarter || "",
            kecamatan: a.city_district || a.district || "",
            kota: a.city || a.town || a.regency || "",
            provinsi: a.state || ""
        };
    } catch (e) {
        return null;
    }
}

function formatWilayah(nama, prefix) {
    if (!nama) return "";
    const bersih = nama.replace(/^(Kelurahan|Kel\.|Desa|Kecamatan|Kec\.)\s+/i, "").trim();
    return bersih ? `${prefix} ${bersih}` : "";
}

function formatKota(nama) {
    if (!nama) return "";
    if (/^(Kota|Kabupaten|Kab\.)\s+/i.test(nama.trim())) return nama.trim();
    return `Kota ${nama.trim()}`;
}