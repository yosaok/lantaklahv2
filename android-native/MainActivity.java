package id.my.kitoar.lantaklah;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(NativeGeocoderPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
