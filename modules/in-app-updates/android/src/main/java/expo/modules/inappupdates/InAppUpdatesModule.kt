package expo.modules.inappupdates

import com.google.android.play.core.appupdate.AppUpdateManager
import com.google.android.play.core.appupdate.AppUpdateManagerFactory
import com.google.android.play.core.appupdate.AppUpdateOptions
import com.google.android.play.core.install.InstallStateUpdatedListener
import com.google.android.play.core.install.model.AppUpdateType
import com.google.android.play.core.install.model.UpdateAvailability
import expo.modules.kotlin.Promise
import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Google Play In-App Updates. Play decides whether an update is available (it only
 * works for builds installed from Play). JS drives the flow: check, start a flexible
 * or immediate update, then complete a downloaded flexible update.
 */
class InAppUpdatesModule : Module() {
  private var manager: AppUpdateManager? = null

  private val listener = InstallStateUpdatedListener { state ->
    sendEvent(
      "onStatusChange",
      mapOf(
        "status" to state.installStatus(),
        "bytesDownloaded" to state.bytesDownloaded().toDouble(),
        "totalBytesToDownload" to state.totalBytesToDownload().toDouble(),
      ),
    )
  }

  private fun updateManager(): AppUpdateManager {
    manager?.let { return it }
    val context = appContext.reactContext ?: throw CodedException("ERR_NO_CONTEXT", "React context is not available", null)
    return AppUpdateManagerFactory.create(context).also {
      it.registerListener(listener)
      manager = it
    }
  }

  override fun definition() = ModuleDefinition {
    Name("InAppUpdates")

    Events("onStatusChange")

    OnDestroy {
      manager?.unregisterListener(listener)
      manager = null
    }

    /** What Play knows about an update for this install. */
    AsyncFunction("checkAsync") { promise: Promise ->
      updateManager().appUpdateInfo
        .addOnSuccessListener { info ->
          promise.resolve(
            mapOf(
              "available" to (info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE),
              "inProgress" to (info.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS),
              "versionCode" to info.availableVersionCode(),
              "immediateAllowed" to info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE),
              "flexibleAllowed" to info.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE),
              "stalenessDays" to info.clientVersionStalenessDays(),
              "priority" to info.updatePriority(),
              "installStatus" to info.installStatus(),
            ),
          )
        }
        .addOnFailureListener { e -> promise.reject(CodedException("ERR_CHECK", e.message ?: "Update check failed", e)) }
    }

    /**
     * Shows Play's update UI. Resolves with the activity result:
     * -1 accepted, 0 declined or closed, 1 failed.
     */
    AsyncFunction("startAsync") { immediate: Boolean, promise: Promise ->
      val activity = appContext.currentActivity
      if (activity == null) {
        promise.reject(CodedException("ERR_NO_ACTIVITY", "No foreground activity", null))
        return@AsyncFunction
      }
      val m = updateManager()
      val type = if (immediate) AppUpdateType.IMMEDIATE else AppUpdateType.FLEXIBLE
      m.appUpdateInfo
        .addOnSuccessListener { info ->
          val canStart = info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE ||
            (immediate && info.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS)
          if (!canStart || !info.isUpdateTypeAllowed(type)) {
            promise.resolve(0)
            return@addOnSuccessListener
          }
          m.startUpdateFlow(info, activity, AppUpdateOptions.newBuilder(type).build())
            .addOnSuccessListener { code -> promise.resolve(code) }
            .addOnFailureListener { e -> promise.reject(CodedException("ERR_START", e.message ?: "Could not start update", e)) }
        }
        .addOnFailureListener { e -> promise.reject(CodedException("ERR_CHECK", e.message ?: "Update check failed", e)) }
    }

    /** Installs a downloaded flexible update; the app restarts. */
    AsyncFunction("completeAsync") { promise: Promise ->
      updateManager().completeUpdate()
        .addOnSuccessListener { promise.resolve(null) }
        .addOnFailureListener { e -> promise.reject(CodedException("ERR_COMPLETE", e.message ?: "Could not install update", e)) }
    }
  }
}
