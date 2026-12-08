package id.my.kitoar.lantaklah;

import android.location.Address;
import android.location.Geocoder;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.List;
import java.util.Locale;

@CapacitorPlugin(name = "NativeGeocoder")
public class NativeGeocoderPlugin extends Plugin {

    @PluginMethod
    public void reverseGeocode(PluginCall call) {
        Double lat = call.getDouble("latitude");
        Double lng = call.getDouble("longitude");

        if (lat == null || lng == null) {
            call.reject("Latitude dan longitude wajib diisi");
            return;
        }

        try {
            Geocoder geocoder = new Geocoder(getContext(), new Locale("id", "ID"));
            List<Address> addresses = geocoder.getFromLocation(lat, lng, 1);

            if (addresses == null || addresses.isEmpty()) {
                geocoder = new Geocoder(getContext(), Locale.getDefault());
                addresses = geocoder.getFromLocation(lat, lng, 1);
            }

            if (addresses == null || addresses.isEmpty()) {
                call.reject("Alamat tidak ditemukan dari Geocoder");
                return;
            }

            Address addr = addresses.get(0);
            JSObject result = new JSObject();
            result.put("thoroughfare", addr.getThoroughfare() != null ? addr.getThoroughfare() : "");
            result.put("subThoroughfare", addr.getSubThoroughfare() != null ? addr.getSubThoroughfare() : "");
            result.put("subLocality", addr.getSubLocality() != null ? addr.getSubLocality() : "");
            result.put("locality", addr.getLocality() != null ? addr.getLocality() : "");
            result.put("subAdminArea", addr.getSubAdminArea() != null ? addr.getSubAdminArea() : "");
            result.put("adminArea", addr.getAdminArea() != null ? addr.getAdminArea() : "");
            result.put("postalCode", addr.getPostalCode() != null ? addr.getPostalCode() : "");
            result.put("countryName", addr.getCountryName() != null ? addr.getCountryName() : "");
            result.put("addressLine", addr.getMaxAddressLineIndex() >= 0 && addr.getAddressLine(0) != null
                ? addr.getAddressLine(0)
                : "");

            call.resolve(result);
        } catch (Exception e) {
            call.reject("Gagal reverse geocode: " + e.getMessage(), e);
        }
    }
}
